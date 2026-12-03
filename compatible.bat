@echo off
setlocal EnableExtensions EnableDelayedExpansion
pushd "%~dp0" >nul 2>nul
if errorlevel 1 (
  echo Could not open the folder that contains this file.
  exit /b 1
)

set "FAILS=0"
set "WARNS=0"
set "FULL=0"
if /i "%~1"=="full" set "FULL=1"
if /i "%~1"=="/full" set "FULL=1"

echo ============================================================
echo   ScanVault - portability and compatibility check
echo ============================================================
echo   Folder : %CD%
echo   System : %OS% / %PROCESSOR_ARCHITECTURE%
echo   Mode   : quick
if "%FULL%"=="1" echo   Mode   : full ^(includes a production build^)
echo.

rem ---------------------------------------------------------- 1. folder
call :heading "1. Folder and permissions"

set "PROJ=%CD%"
set "PLEN=0"
:lenloop
if not defined PROJ goto lendone
set "PROJ=%PROJ:~1%"
set /a PLEN+=1
goto lenloop
:lendone
if !PLEN! GTR 180 (
  call :warn "Project path is !PLEN! characters. Keep it under 180 to avoid Windows MAX_PATH problems."
) else (
  call :ok "Project path length is fine (!PLEN! characters)."
)

if not "%CD%"=="%CD: =%" call :warn "Path contains spaces. Supported here, but some zip or CI tools mishandle them."

set "WRITETEST=%CD%\.compat-write-test.tmp"
> "%WRITETEST%" echo test 2>nul
if exist "%WRITETEST%" (
  del "%WRITETEST%" >nul 2>nul
  call :ok "Project folder is writable."
) else (
  call :fail "Project folder is not writable. Move it somewhere writable or fix permissions."
)

rem ---------------------------------------------------------- 2. tools
call :heading "2. Required tools"

where node >nul 2>nul
if errorlevel 1 (
  call :fail "Node.js not found on PATH. Install Node.js 20.19+ or 22.12+ (LTS) from nodejs.org."
) else (
  for /f "delims=" %%v in ('node -p "process.versions.node" 2^>nul') do set "NODEVER=%%v"
  for /f "tokens=1,2 delims=." %%a in ("!NODEVER!") do (
    set "NODEMAJ=%%a"
    set "NODEMIN=%%b"
  )
  call :ok "Node.js !NODEVER! found."
  set "NODEOK=0"
  if !NODEMAJ! GEQ 23 set "NODEOK=1"
  if !NODEMAJ! EQU 22 if !NODEMIN! GEQ 12 set "NODEOK=1"
  if !NODEMAJ! EQU 20 if !NODEMIN! GEQ 19 set "NODEOK=1"
  if "!NODEOK!"=="0" (
    call :fail "Node !NODEVER! is too old. Vite 7 needs Node 20.19+ or 22.12+."
  ) else (
    call :ok "Node version satisfies Vite 7."
  )
)

where npm >nul 2>nul
if errorlevel 1 (
  call :fail "npm not found. Reinstall Node.js with npm included."
) else (
  for /f "delims=" %%v in ('npm --version 2^>nul') do set "NPMVER=%%v"
  for /f "tokens=1 delims=." %%a in ("!NPMVER!") do set "NPMMAJ=%%a"
  if !NPMMAJ! LSS 9 (
    call :warn "npm !NPMVER! is old. Use npm 9 or newer with this lockfile."
  ) else (
    call :ok "npm !NPMVER! found."
  )
)

where git >nul 2>nul
if errorlevel 1 (
  call :info "Git not found. Optional for running the site, recommended for version control."
) else (
  call :ok "Git found."
)

set "CHROME="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" set "CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if defined CHROME (
  call :ok "Chrome found. Only needed to rebuild the PDFs and presentation."
) else (
  call :warn "Chrome not found. Set CHROME_PATH if you want to run docs:build or presentation:build."
)

netstat -ano | findstr /c:":5173" | findstr /c:"LISTENING" >nul 2>nul
if not errorlevel 1 call :info "Port 5173 is in use. Fine if a dev server is already running; Vite will otherwise pick the next free port."

rem ---------------------------------------------------------- 3. files
call :heading "3. Required project files"

for %%F in (index.html package.json package-lock.json vite.config.js netlify.toml README.md) do (
  if exist "%%F" (
    call :ok "%%F"
  ) else (
    call :fail "%%F is missing"
  )
)

for %%D in (src public docs team scripts image) do (
  if exist "%%D\" (
    call :ok "%%D\"
  ) else (
    call :fail "%%D\ is missing"
  )
)

if exist "docs\Scan-Vault-Master-Documentation.pdf" (
  call :ok "Master documentation PDF present."
) else (
  call :warn "Master documentation PDF missing. Run: npm run docs:build"
)

if exist "docs\presentation\Scan-Vault-Presentation.pptx" (
  call :ok "Presentation PPTX present."
) else (
  call :warn "Presentation PPTX missing. Run: npm run presentation:build"
)

if exist "package-lock.json" (
  findstr /c:"lockfileVersion" package-lock.json >nul 2>nul
  if errorlevel 1 (
    call :warn "package-lock.json has no lockfileVersion. Run npm install to regenerate it."
  ) else (
    call :ok "Lockfile present, so npm ci will install exact versions."
  )
)

rem ---------------------------------------------------------- 4. deps
call :heading "4. Installed dependencies"

if not exist "node_modules\" (
  call :warn "node_modules is missing. Run: npm ci"
) else (
  call :ok "node_modules folder found."
  call npm ls --depth=0 >nul 2>nul
  if errorlevel 1 (
    call :warn "npm ls reports missing or extraneous packages. Run: npm ci"
  ) else (
    call :ok "Top-level dependencies match package.json."
  )
)

if exist "node_modules\.bin\vite.cmd" (
  call :ok "Vite CLI is installed."
) else (
  call :warn "Vite CLI missing. Run: npm ci"
)

rem ---------------------------------------------------------- 5. paths
call :heading "5. Machine-specific paths"

where node >nul 2>nul
if errorlevel 1 (
  call :info "Skipped source path scan because Node.js is missing."
) else (
  node -e "const fs=require('fs');const bad=[];const walk=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+e.name;if(e.isDirectory())walk(p);else if(/\.(jsx?|css|html)$/.test(e.name)){const t=fs.readFileSync(p,'utf8');if(/(^|[^A-Za-z0-9])[A-Za-z]:[\\/]/.test(t))bad.push(p)}}};walk('src');if(bad.length){console.log(bad.join(', '));process.exit(1)}" > "%TEMP%\scanvault-badpaths.txt" 2>nul
  if errorlevel 1 (
    set /p BADPATHS=<"%TEMP%\scanvault-badpaths.txt"
    call :fail "Hard-coded drive path in: !BADPATHS!"
  ) else (
    call :ok "No absolute drive paths under src\."
  )
  del "%TEMP%\scanvault-badpaths.txt" >nul 2>nul
)

findstr /s /i /m /c:"C:/Program Files" scripts\*.mjs >nul 2>nul
if not errorlevel 1 call :info "scripts\ lists a Chrome install path. Set CHROME_PATH where Chrome lives elsewhere."

if exist ".env" call :warn ".env exists in the project root. Do not copy secrets when sharing or zipping the project."

rem ---------------------------------------------------------- 6. build
call :heading "6. Build output"

if exist "dist\index.html" (
  call :ok "dist\index.html present, so a production build exists."
) else (
  call :info "No production build yet. Run: npm run build"
)

if exist "dist\assets\" (
  dir /b "dist\assets\index-*.js" >nul 2>nul && call :ok "Hashed JS bundle present in dist\assets." || call :warn "dist\assets has no index-*.js bundle. Rebuild with npm run build"
)

rem ---------------------------------------------------------- 7. build test
call :heading "7. Optional build test"

if "%FULL%"=="1" (
  echo   Running npm run build ...
  call npm run build
  if errorlevel 1 (
    call :fail "Production build failed on this machine."
  ) else (
    if exist "dist\index.html" (
      call :ok "Build completed and dist\index.html exists."
    ) else (
      call :fail "Build reported success but dist\index.html is missing."
    )
  )
) else (
  call :info "Quick mode. Run: compatible.bat full   to also test a production build."
)

rem ---------------------------------------------------------- summary
echo.
echo ============================================================
echo   RESULT
echo ============================================================
if not "%FAILS%"=="0" (
  echo   %FAILS% blocking problem^(s^), %WARNS% warning^(s^).
  echo   Fix the FAIL lines above before moving this project.
) else (
  echo   No blocking problems found. %WARNS% warning^(s^).
  echo   This copy should run on this machine.
)
echo.
echo   Next steps:
echo     npm ci          install the exact dependency versions
echo     npm run dev     start the site at http://localhost:5173
echo     npm run build   build the static site into dist\
echo.
popd
if "%FAILS%"=="0" exit /b 0
exit /b 1

rem ---------------------------------------------------------- helpers
:heading
echo.
echo -- %~1
exit /b 0

:ok
echo   [ OK ]  %~1
exit /b 0

:warn
echo   [WARN]  %~1
set /a WARNS+=1
exit /b 0

:fail
echo   [FAIL]  %~1
set /a FAILS+=1
exit /b 0

:info
echo   [INFO]  %~1
exit /b 0

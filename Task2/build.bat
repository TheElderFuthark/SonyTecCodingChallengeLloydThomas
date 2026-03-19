@ECHO OFF


call npm run compile-app --prefix ./client/
call npm run build-app --prefix ./client/


@PAUSE

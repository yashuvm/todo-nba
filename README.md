1)  For initalize typescript compiler 
    -> npx tsc --init

2) Every time when the change in the code then rebuild the typescirpt code 
 pnpm i tsc-watch
 in the package json file 
 script:{
    "dev":"tsc-watch --onSuccess \"node dist/server.js\""
 }
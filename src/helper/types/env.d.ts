//type declaration file
export{ };
declare global{
    namespace NodeJs{
        interface ProcessEnv{
            BROWSER:"chrome"|"firefox"|"webkit";
            ENV:"uat"|"prod"|"test",
            BASEURL:string,
            HEAD:"true"|"false"
        }
    }
}
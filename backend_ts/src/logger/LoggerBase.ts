export type LogLevel =   'INFO' | 'WARN' | 'ERROR' |'DEBUG' ;

export abstract class LoggerBase{
    protected logLevel:LogLevel='INFO';
    constructor(level?:LogLevel){
        if(level)  this.logLevel=level;
    }
    protected getTimeStamp():string{
        return new Date().toISOString();
    }
    protected format(level:LogLevel ,messages:string):string{
        return '[${level}] ${this.getTImeStamp()}-{$message}';
    }
    abstract logMsg(level:LogLevel,message:string):void;
}
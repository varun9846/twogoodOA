// import { createLogger, format, transports } from 'winston';
// import DailyRotateFile from 'winston-daily-rotate-file';

const stringifyData = (data) => {
  try {
    return JSON.stringify(data, null, 2);
  } catch (error) {
    // If JSON.stringify fails, fallback to toString()
    return data.toString();
  }
};

// const customFormat = format.printf(({ level, message, timestamp }) => {
//   return `[${timestamp} ${level} ] ${stringifyData(message)}`;
// });

let logger;

const initLogger = () => {
  // if (logger) {
  //   return logger; // Return the existing logger instance
  // }

  // logger = createLogger({
  //   level: 'info',
  //   format: format.combine(
  //     format.timestamp({ format: 'DD-MM-YYYY' }),
  //     format.errors({ stack: true }),
  //     format.splat(),
  //     customFormat
  //   ),
  //   transports: [
  //     new DailyRotateFile({
  //       filename: 'logs/application-%DATE%.log',
  //       datePattern: 'YYYY-MM-DD',
  //       maxSize: '50m',
  //       maxFiles: '14d'
  //     }),
  //     new transports.Console()
  //   ]
  // });

  // logger.info("APP Started (This Message print's when app get's first request not when app starts up)");

  // // Override the default console methods to intercept messages
  // const originalConsoleLog = console.log;
  // console.log = (...args) => {
  //   logger.info(...args);
  //   originalConsoleLog(...args);
  // };

  // const originalConsoleError = console.error;
  // console.error = (...args) => {
  //   logger.error(...args);
  //   originalConsoleError(...args);
  // };

  // // Ensure that logs are written before the process exits
  // const handleExit = () => {
  //   logger.info("APP Closing");
  //   logger.end();
  // };

  // // Listen for process events
  // process.on('beforeExit', handleExit);
  // process.on('exit', handleExit);
  // process.on('uncaughtException', handleExit);
  // process.on('SIGINT', handleExit);
  // process.on('SIGTERM', handleExit);

  // return logger;
};

export default initLogger();
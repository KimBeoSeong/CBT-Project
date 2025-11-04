/**
 * Node modules
 */
import { createPool } from "mysql2/promise";
<<<<<<< HEAD
// import { Connector } from "@google-cloud/cloud-sql-connector";
<<<<<<< HEAD

// const connector = new Connector();
// const clientOpts = await connector.getOptions({
//   instanceConnectionName: 'dct-project-1723292845802:asia-northeast3:cbt-proejct-sql',
//   ipType: 'PUBLIC',
// });
=======
>>>>>>> origin/feature/examApply
=======
import { Connector } from "@google-cloud/cloud-sql-connector";
>>>>>>> origin/feature/question-register

/**
 * Custom modules
 */
import { config } from "../config/index.js";
import { logger } from "./winston.js";

// const connector = new Connector();
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> origin/feature/question-register
// const clientOpts = await connector
//   .getOptions({
//     instanceConnectionName: config.INSTANCE_CONNECTION_NAME,
//     ipType: "PUBLIC",
//   })
//   .catch((err) => {
//     console.error('Cloud SQL error occurs');
//     logger.error(
//       err.response?.data?.error?.errors[0]?.message ||
//         err.response?.data?.error?.message ||
//         err
//     );
//     process.exit(1);
//   });
// const connector = new Connector();
// const clientOpts = await connector
//   .getOptions({
//     instanceConnectionName: config.INSTANCE_CONNECTION_NAME,
//     ipType: "PUBLIC",
//   })
//   .catch((err) => {
//     console.error('Cloud SQL error occurs');
//     logger.error(
//       err.response?.data?.error?.errors[0]?.message ||
//         err.response?.data?.error?.message ||
//         err
//     );
//     process.exit(1);
//   });
<<<<<<< HEAD
=======
// const clientOpts = await connector.getOptions({
//   instanceConnectionName: 'dct-project-1723292845802:asia-northeast3:cbt-proejct-sql',
//   ipType: 'PUBLIC',
// });
>>>>>>> origin/feature/examApply
=======
>>>>>>> origin/feature/question-register

const dbConfig = {
  host: config.DB_HOST,
  user: config.DB_USER,
  password: config.DB_PASS,
  port: config.DB_PORT,
  database: config.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
<<<<<<< HEAD
<<<<<<< HEAD
  //...clientOpts,
=======
  // ...clientOpts,
>>>>>>> origin/feature/examApply
=======
  //...clientOpts,
>>>>>>> origin/feature/question-register
};

const { password, ...poolOptions } = dbConfig;

export const pool = createPool(dbConfig);

export const connectToDatabase = async () => {
  try {
    const connection = await pool.getConnection();
    logger.info("Database has been connected successfully:", poolOptions);
    connection.release();
  } catch (err) {
    if (err instanceof Error) throw err;
    logger.error("Database connection failed", err);
  }
};

export const disconnectDatabase = async () => {
  try {
    await pool.end();
  } catch (err) {
    if (err instanceof Error) throw err;
    logger.error("Database connection failed", err);
  }
};

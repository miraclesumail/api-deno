/*
 * @Author: sumail sumail@xyzzdev.com
 * @Date: 2026-03-17 20:52:10
 * @LastEditors: sumail sumail@xyzzdev.com
 * @LastEditTime: 2026-03-17 21:12:26
 * @FilePath: /deno1/lib/db.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import mysql from "mysql2/promise"; // 注意：导入 promise 版本


// 创建数据库连接池
export const pool = mysql.createPool({
  host: "127.0.0.1",       // 本地 MySQL 地址 (建议用 127.0.0.1 替代 localhost 以避免 IPv6 解析问题)
  port: 3306,              // MySQL 默认端口
  user: "root",            // 你的数据库用户名
  password: "tjsb1991", // 你的数据库密码 (请替换成你自己的)
  database: "test",     // 你要查询的数据库名称 (请替换)
  waitForConnections: true,
  connectionLimit: 10,     // 最大并发连接数
});

// try {
//   client = await new Client().connect({
//     hostname: '127.0.0.1',
//     username: 'root',
//     password: 'tjsb1991', // 刚才在 brew 安装后设置的密码
//     db: 'test', // 确保你已经 CREATE DATABASE test_db;
//     port: 3306,
//   });
//   console.log('✅ 成功连接到 MySQL 数据库');
// } catch (error) {
//   console.error('❌ 数据库连接失败:');
//   throw error;
// }

// export default client;

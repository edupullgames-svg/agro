// AgroTech data layer.
//
// The application talks exclusively to a self-hosted MySQL / MariaDB database
// using the `mysql2` connection pool below. There is no in-memory, mock or demo
// data anywhere in the system — every screen is driven entirely by the database.
//
// Configure the connection with the following environment variables:
//   DB_HOST, DB_PORT (optional), DB_USER, DB_PASSWORD, DB_NAME
//
// Provision the schema and reference data using `scripts/setup.sql` (or import
// the full production dump in `scripts/agrotech.sql`).

import type { Pool, PoolConnection } from 'mysql2/promise'

/**
 * Thrown when the application attempts to reach the database before the
 * connection environment variables have been configured. Read paths catch this
 * via {@link safeQuery} and render empty states; write paths surface it as a
 * clear error so the operator knows to configure the database.
 */
export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super(
      'Database connection is not configured. Set DB_HOST, DB_USER, DB_PASSWORD and DB_NAME to connect AgroTech to your MySQL/MariaDB server.',
    )
    this.name = 'DatabaseNotConfiguredError'
  }
}

/** True when the database connection environment variables are present. */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DB_HOST && process.env.DB_NAME && process.env.DB_USER)
}

let pool: Pool | null = null

async function getPool(): Promise<Pool> {
  if (!isDatabaseConfigured()) {
    throw new DatabaseNotConfiguredError()
  }

  if (!pool) {
    const mysql = await import('mysql2/promise')
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      dateStrings: false,
      // Allows JSON columns and multi-statement seed scripts to behave predictably.
      multipleStatements: false,
    })
  }

  return pool
}

/**
 * Run a parameterised SQL statement and return the raw rows / result header.
 * Throws if the database is not configured or the query fails.
 */
export async function query<T>(sql: string, params?: unknown[]): Promise<T> {
  const dbPool = await getPool()
  const [rows] = await dbPool.execute(sql, params)
  return rows as T
}

/** Run a query and return the first row, or `null` when there are no results. */
export async function queryOne<T>(sql: string, params?: unknown[]): Promise<T | null> {
  const rows = await query<T[]>(sql, params)
  return rows[0] ?? null
}

/**
 * Resilient read helper. Use on GET / data-loading paths so a missing or
 * unreachable database renders a graceful empty state instead of crashing the
 * page. Write paths should use {@link query} directly so failures are surfaced.
 */
export async function safeQuery<T>(sql: string, params: unknown[] | undefined, fallback: T): Promise<T> {
  try {
    return await query<T>(sql, params)
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      console.warn('[v0] Database not configured — returning empty result set.')
    } else {
      console.error('[v0] Database query failed:', error)
    }
    return fallback
  }
}

/** Run a set of statements inside a single transaction. */
export async function transaction<T>(
  callback: (connection: PoolConnection) => Promise<T>,
): Promise<T> {
  const dbPool = await getPool()
  const connection = await dbPool.getConnection()
  await connection.beginTransaction()

  try {
    const result = await callback(connection)
    await connection.commit()
    return result
  } catch (error) {
    await connection.rollback()
    throw error
  } finally {
    connection.release()
  }
}

export default { query, queryOne, safeQuery, transaction, isDatabaseConfigured }

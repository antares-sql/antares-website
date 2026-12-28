/**
 * Two versions of the same schema in the PostgreSQL test database, for the screenshots and the videos of the schema comparison.
 * The rows of the destination (shop) have what stops the migration script: three customers without an email.
 */
const { execFileSync } = require('child_process')

const postgres = sql => execFileSync('docker', ['exec', 'antares-test-postgres-1', 'psql', '-U', 'postgres', '-d', 'antares_test', '-c', sql], { stdio: 'pipe' })

const DROP = 'DROP SCHEMA IF EXISTS shop_staging CASCADE; DROP SCHEMA IF EXISTS shop CASCADE;'

const create = () => postgres(`${DROP}
  CREATE SCHEMA shop_staging; CREATE SCHEMA shop;
  CREATE TABLE shop.customers (id serial PRIMARY KEY, name varchar(120) NOT NULL, email varchar(255), notes text);
  CREATE TABLE shop.products (id serial PRIMARY KEY, name varchar(200) NOT NULL, price numeric(10,2) NOT NULL);
  CREATE TABLE shop.orders (id serial PRIMARY KEY, customer_id int NOT NULL REFERENCES shop.customers (id), status varchar(20) NOT NULL, total numeric(10,2) NOT NULL);
  CREATE TABLE shop.old_carts (id serial PRIMARY KEY, customer_id int, created timestamp);
  CREATE VIEW shop.open_orders AS SELECT id, customer_id, total FROM shop.orders WHERE status = 'open';
  INSERT INTO shop.customers (name, email) SELECT 'Customer ' || n, CASE WHEN n > 3 THEN 'customer' || n || '@example.com' END FROM generate_series(1, 200) n;
  CREATE TABLE shop_staging.customers (id serial PRIMARY KEY, name varchar(120) NOT NULL, email varchar(255) NOT NULL, notes text, phone varchar(30), CONSTRAINT customers_email UNIQUE (email));
  CREATE TABLE shop_staging.products (id serial PRIMARY KEY, name varchar(200) NOT NULL, price numeric(10,2) NOT NULL);
  CREATE TABLE shop_staging.orders (id serial PRIMARY KEY, customer_id int NOT NULL REFERENCES shop_staging.customers (id), status varchar(20) NOT NULL, total numeric(10,2) NOT NULL, coupon_id int);
  CREATE TABLE shop_staging.coupons (id serial PRIMARY KEY, code varchar(20) NOT NULL UNIQUE, discount numeric(5,2) NOT NULL);
  CREATE INDEX orders_status ON shop_staging.orders (status);
  CREATE VIEW shop_staging.open_orders AS SELECT id, customer_id, total, coupon_id FROM shop_staging.orders WHERE status = 'open';`)
const drop = () => postgres(DROP)

module.exports = { create, drop, postgres }

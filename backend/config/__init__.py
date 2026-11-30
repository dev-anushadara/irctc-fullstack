# This file makes 'config' a Python package.
# Required by Django to recognize this as the project configuration folder.

# PyMySQL: Acts as a drop-in replacement for mysqlclient (no C compiler needed).
# This line must be here so Django uses PyMySQL as the MySQL driver.
import pymysql
pymysql.install_as_MySQLdb()


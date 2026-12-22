package com.focus.mybatis.DynamicDataSource;

/**
 * @description: DataSourceHolder用于持有当前线程中使用的数据源信息
 * @create: 2024-4-7 11:16
 */
public class DataSourceHolder {
    private static final ThreadLocal<String> dbName = new ThreadLocal<String>();
    private static final ThreadLocal<String> dbDriver = new ThreadLocal<String>();
    private static final ThreadLocal<String> dbUrl = new ThreadLocal<String>();
    private static final ThreadLocal<String> dbUsername = new ThreadLocal<String>();
    private static final ThreadLocal<String> dbPassword = new ThreadLocal<String>();

    public static void setDbName(String  name) { dbName.set(name); }
    public static String getDbName() {
        return dbName.get();
    }

    public static void setDbDriver(String  driver) { dbDriver.set(driver); }
    public static String getDbDriver() {
        return dbDriver.get();
    }

    public static void setDbUrl(String  url) { dbUrl.set(url); }
    public static String getDbUrl() {
        return dbUrl.get();
    }

    public static void setDbUsername(String  username) { dbUsername.set(username); }
    public static String getDbUsername() {
        return dbUsername.get();
    }

    public static void setDbPassword(String  password) { dbPassword.set(password); }
    public static String getDbPassword() {
        return dbPassword.get();
    }

    public static void clearDb() {
        dbName.remove();
        dbDriver.remove();
        dbUrl.remove();
        dbUsername.remove();
        dbPassword.remove();
    }
}

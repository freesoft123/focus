package com.focus.mybatis.DynamicDataSource;


import com.zaxxer.hikari.HikariDataSource;
import org.apache.commons.lang3.StringUtils;
import org.springframework.jdbc.datasource.lookup.AbstractRoutingDataSource;

import javax.sql.DataSource;
import java.util.HashMap;
import java.util.Map;

public class DynamicDataSource extends AbstractRoutingDataSource {

    private static Map<Object, Object> targetDataSource = new HashMap<Object, Object>();
    private static final String DEFAULT_DB_NAME = "mysql";  // 默认数据库名
    private static final String DEFAULT_DB_DRIVER = "com.mysql.cj.jdbc.Driver";  // 默认数据库驱动
    private static final String DEFAULT_DB_URL = System.getenv().getOrDefault(
            "FOCUS_DB_URL",
            "jdbc:mysql://localhost:3306/focus?useUnicode=true&characterEncoding=utf-8&useSSL=true&serverTimezone=UTC"
    );  // 默认数据库连接地址
    private static final String DEFAULT_DB_USERNAME = System.getenv().getOrDefault("FOCUS_DB_USERNAME", "root");  // 默认数据库用户名
    private static final String DEFAULT_DB_PASSWORD = System.getenv().getOrDefault("FOCUS_DB_PASSWORD", "");  // 默认数据库密码

    //默认构造
    public DynamicDataSource() {}

    /**
     * 创建并获取数据源
     * @return
     */
    @Override
    protected DataSource determineTargetDataSource() {
        // 获取数据源名称
        String dbName = (String) determineCurrentLookupKey();
        // 获取数据源
        DataSource dataSource = null;
        try {
            dataSource = getDataSourceByName(dbName);
        } catch (Exception e) {
            e.printStackTrace();
        }

        return dataSource;
    }

    /**
     * 获取数据库名称，可根据获取的数据库名称查询数据库配置信息，
     * 通过配置信息动态创建数据源
     * @return
     */
    @Override
    protected Object determineCurrentLookupKey() {
        String dbName = DataSourceHolder.getDbName();
        if(StringUtils.isEmpty(dbName)) {
            dbName = DEFAULT_DB_NAME;
        }
        return dbName;
    }

    /**
     * 通过数据库的配置信息获取数据源
     * @param dbName 数据库名称
     * @return
     */
    public synchronized DataSource getDataSourceByName(String dbName) throws Exception {

        DataSource dataSource = (DataSource) targetDataSource.get(dbName);
        if (dataSource == null) {
            dataSource = createDataSource(dbName);// 创建数据源
            // 如果创建数据源成功则缓存数据源，避免重复创建相同的数据源
            if(dataSource != null) {
                targetDataSource.put(dbName, dataSource);
            }
        }

        return  dataSource;
    }

    /**
     * 通过数据库的配置创建数据源
     * @param dbName 数据库名称
     * @return
     */
    public DataSource createDataSource(String dbName) throws Exception {
        // 创建数据源
        HikariDataSource hikariDataSource = new HikariDataSource();
        if(dbName.equals(DEFAULT_DB_NAME)) {
            hikariDataSource.setDriverClassName(DEFAULT_DB_DRIVER);
            hikariDataSource.setJdbcUrl(DEFAULT_DB_URL);
            hikariDataSource.setUsername(DEFAULT_DB_USERNAME);
            hikariDataSource.setPassword(DEFAULT_DB_PASSWORD);
        } else {
            String driver = DataSourceHolder.getDbDriver();  // 数据库驱动
            String url = DataSourceHolder.getDbUrl();  // 数据库连接地址
            String username = DataSourceHolder.getDbUsername();  // 数据库用户名
            String password = DataSourceHolder.getDbPassword();  // 数据库密码


            hikariDataSource.setDriverClassName(driver);
            hikariDataSource.setJdbcUrl(url);
            hikariDataSource.setUsername(username);
            hikariDataSource.setPassword(password);
        }

        //连接池配置
        hikariDataSource.setMinimumIdle(5);
        hikariDataSource.setMaximumPoolSize(20);
        hikariDataSource.setAutoCommit(true);
        hikariDataSource.setPoolName("SpringBootHikariCP");
        hikariDataSource.setMaxLifetime(1800000);
        hikariDataSource.setIdleTimeout(600000);
        hikariDataSource.setConnectionTimeout(30000);

        return hikariDataSource;
    }

    @Override//重载为空，原函数afterPropertiesSet以及determineTargetDataSource都用重载后的函数，不然会报错
    public void afterPropertiesSet() {

    }
}

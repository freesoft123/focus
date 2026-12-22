package com.focus.build.controller;

import com.focus.build.service.sqlQueryService;
import com.focus.mybatis.pojo.dbInfo;
import com.focus.mybatis.DynamicDataSource.DataSourceHolder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class sqlQueryResponse {
    @Autowired
    @Qualifier("sqlQueryService")
    private sqlQueryService sqlQueryService;

    //@CrossOrigin(origins = "*", maxAge = 3600)
    @RequestMapping(value = "/getsqldata")
    @ResponseBody
    public Object getSqlData(@RequestBody dbInfo dbinfo, @RequestParam(required = false) String sqlQuery) throws Exception {
        System.out.println("访问的数据库为：" + dbinfo.getName()+ "," + "类型为：" + dbinfo.getType());
        DataSourceHolder.setDbName(dbinfo.getName());
        DataSourceHolder.setDbDriver(dbinfo.getDriver());
        DataSourceHolder.setDbUrl(dbinfo.getUrl());
        DataSourceHolder.setDbUsername(dbinfo.getUsername());
        DataSourceHolder.setDbPassword(dbinfo.getPassword());

        Map<String, Object> resultMsg = new HashMap<String, Object>();
        List<Map<String, Object>> sqlData;
        sqlData = sqlQueryService.sqlQuery(sqlQuery);
        resultMsg.put("data", sqlData);
        DataSourceHolder.clearDb();
        return resultMsg;
    }
}

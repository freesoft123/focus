package com.focus.build.controller;

import com.focus.mybatis.pojo.dbInfo;
import com.focus.mybatis.service.dbInfoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;

@Controller
public class getdbInfoResponse {
    @Autowired
    @Qualifier("dbInfoService")
    private dbInfoService dbInfoService;

    @RequestMapping(value = "/getDbName")
    @ResponseBody
    public Object getDbName() throws Exception {
        List<String> dbNameList = dbInfoService.dbNameList();
        return dbNameList;
    }

    @RequestMapping(value = "/getDbInfoByName")
    @ResponseBody
    public Object getDbInfoByName(@RequestParam String dbName) throws Exception {
        dbInfo dbInfo = dbInfoService.dbInfoByName(dbName);
        return dbInfo;
    }
}

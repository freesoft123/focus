package com.focus.datasource.controller;


import com.focus.mybatis.pojo.dbInfo;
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
public class datasourceResponse {
    @Autowired
    @Qualifier("dbInfoService")
    private com.focus.mybatis.service.dbInfoService dbInfoService;

    @RequestMapping(value = "/getDbInfoByPage")
    @ResponseBody
    public Object getDbInfoByPage(@RequestParam String search, @RequestParam Integer current, @RequestParam Integer size) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        Integer total = dbInfoService.dbInfoCount(search);
        resultMsg.put("total", total);
        List<dbInfo> dbInfoList = dbInfoService.dbInfoByPage(search,(current-1)*size, size);
        resultMsg.put("records", dbInfoList);
        return resultMsg;
    }
    @RequestMapping(value = "/dbinfo/add")
    @ResponseBody
    public Object addDbInfo(@RequestBody dbInfo dbInfo)  throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        dbInfoService.insertDbInfo(dbInfo);
        resultMsg.put("ID", dbInfo.getId());
        return resultMsg;
    }
    @RequestMapping(value = "/dbinfo/update")
    @ResponseBody
    public Object updateDbInfo(@RequestBody dbInfo dbInfo)  throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        dbInfoService.updateDbInfo(dbInfo);
        resultMsg.put("ID", dbInfo.getId());
        return resultMsg;
    }
    @RequestMapping(value = "/dbinfo/delete")
    @ResponseBody
    public void deleteDbInfo(@RequestParam Integer ID)  throws Exception {
        dbInfoService.deleteDbInfo(ID);
    }
}

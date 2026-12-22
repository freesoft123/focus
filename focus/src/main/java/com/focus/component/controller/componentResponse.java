package com.focus.component.controller;


import com.focus.mybatis.pojo.component;
import com.focus.mybatis.service.componentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class componentResponse {
    @Autowired
    @Qualifier("componentService")
    private componentService componentService;

    @RequestMapping(value = "/com/list")
    @ResponseBody
    public Object findComponentByPage(@RequestParam String search, @RequestParam Integer current, @RequestParam Integer size) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        Integer total = componentService.componentCount(search);
        resultMsg.put("total", total);
        List<component> comList = componentService.componentByPage(search,(current-1)*size,size);
        resultMsg.put("records", comList);
        return resultMsg;
    }

    @PostMapping(value = "/com/add")
    @ResponseBody
    public Object addComponent(@RequestParam("file") MultipartFile componentFile, @RequestParam("folder") String folder) throws IOException {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (!componentFile.isEmpty()) {
            Integer id = 0;
            String fileName = componentFile.getOriginalFilename();
            String name = fileName.substring(0, fileName.lastIndexOf("."));//截取组件名称
            String type = componentFile.getContentType();
            String size;
            long fileSize = componentFile.getSize();
            if ( fileSize < 1024) {
                size = fileSize + "bytes";
            } else if ( fileSize/1024 < 1024) {
                size = fileSize/1024 + "KB";
            } else {
                size = fileSize/1024/1024 + "MB";
            }
            String path = '/' + folder+ '/' + fileName;
            Date uploadTime = new Date();
            component component = new component(id, name, type, size, path, uploadTime);
            componentService.insertComponent(component);
            componentService.componentUpload(componentFile,folder);
            resultMsg.put("result", "OK");
        } else {
            resultMsg.put("result", "failure");
        }
        return resultMsg;
    }

    @RequestMapping(value = "/com/update")
    @ResponseBody
    public Object updateComponent(@RequestParam("id") Integer ID, @RequestParam("file") MultipartFile componentFile, @RequestParam("folder") String folder) throws IOException {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (!componentFile.isEmpty()) {
            Integer id = ID;
            String fileName = componentFile.getOriginalFilename();
            String name = fileName.substring(0, fileName.lastIndexOf("."));//截取组件名称
            String type = componentFile.getContentType();
            String size;
            long fileSize = componentFile.getSize();
            if ( fileSize < 1024) {
                size = fileSize + "bytes";
            } else if ( fileSize/1024 < 1024) {
                size = fileSize/1024 + "KB";
            } else {
                size = fileSize/1024/1024 + "MB";
            }
            String path = '/' + folder+ '/' + fileName;
            Date uploadTime = new Date();
            component component = new component(id, name, type, size, path, uploadTime);
            componentService.updateComponent(component);
            componentService.componentUpload(componentFile,folder);
            resultMsg.put("result", "OK");
        } else {
            resultMsg.put("result", "failure");
        }
        return resultMsg;
    }

    @RequestMapping(value = "/com/delete")
    @ResponseBody
    public void deleteComponent(@RequestParam Integer ID)  throws Exception {
        componentService.deleteComponent(ID);
    }
}

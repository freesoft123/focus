package com.focus.map.controller;


import com.focus.mybatis.pojo.map;
import com.focus.mybatis.service.mapService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class mapResponse {
    @Autowired
    @Qualifier("mapService")
    private mapService mapService;

    @RequestMapping(value = "/map/list")
    @ResponseBody
    public Object findMapByPage(@RequestParam String search, @RequestParam Integer current, @RequestParam Integer size) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        Integer total = mapService.mapCount(search);
        resultMsg.put("total", total);
        List<map> mapList = mapService.mapByPage(search,(current-1)*size,size);
        resultMsg.put("records", mapList);
        return resultMsg;
    }

    @PostMapping(value = "/addmap")
    @ResponseBody
    public Object addMap(@RequestParam("file") MultipartFile mapFile, @RequestParam("folder") String folder) throws IOException {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (!mapFile.isEmpty()) {
            Integer id = 0;
            String fileName = mapFile.getOriginalFilename();
            String name = fileName.substring(0, fileName.lastIndexOf("."));//截取地图名称
            String type = mapFile.getContentType();
            String size;
            long fileSize = mapFile.getSize();
            if ( fileSize < 1024) {
                size = fileSize + "bytes";
            } else if ( fileSize/1024 < 1024) {
                size = fileSize/1024 + "KB";
            } else {
                size = fileSize/1024/1024 + "MB";
            }
            String path = '/' + folder+ '/' + fileName;
            Date uploadTime = new Date();
            map map = new map(id, name, type, size, path, uploadTime);
            mapService.insertMap(map);
            mapService.mapUpload(mapFile,folder);
            resultMsg.put("result", "OK");
        } else {
            resultMsg.put("result", "failure");
        }
        return resultMsg;
    }

    @RequestMapping(value = "/map/delete")
    @ResponseBody
    public void deleteMap(@RequestParam Integer ID)  throws Exception {
        mapService.deleteMap(ID);
    }
}

package com.focus.category.controller;


import com.focus.mybatis.pojo.screenCategory;
import com.focus.mybatis.service.categoryService;
import com.focus.mybatis.service.screenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class categoryResponse {
    @Autowired
    @Qualifier("screenService")
    private screenService screenService;

    @Autowired
    @Qualifier("categoryService")
    private categoryService categoryService;

    @RequestMapping(value = "/category/add")
    @ResponseBody
    public Object addCategory(@RequestBody screenCategory screenCategory)  throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        categoryService.insertCategory(screenCategory);
        categoryService.createTable(screenCategory.getCategory());
        List<screenCategory> categoryList = screenService.getScreenCategory();
        resultMsg.put("categoryList", categoryList);
        return resultMsg;
    }

    @RequestMapping(value = "/category/delete")
    @ResponseBody
    public Object deleteCategory(@RequestParam Integer categoryID, @RequestParam String category) throws Exception {
        categoryService.deleteCategory(categoryID);
        categoryService.dropTable(category);
        System.out.println("删除的大屏类别为：" + category);
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        List<screenCategory> categoryList = screenService.getScreenCategory();
        resultMsg.put("categoryList", categoryList);
        return resultMsg;
    }

    @RequestMapping(value = "/category/update")
    @ResponseBody
    public Object updateCategory(@RequestParam String oldCategory,@RequestBody screenCategory screenCategory) throws IOException {
        categoryService.updateCategory(screenCategory);
        if(!oldCategory.equalsIgnoreCase(screenCategory.getCategory())) {
            if (screenService.CategoryExist(oldCategory) > 0) {
                categoryService.updateTableName(oldCategory, screenCategory.getCategory());
            }
        }
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        List<screenCategory> categoryList = screenService.getScreenCategory();
        resultMsg.put("categoryList", categoryList);
        return resultMsg;
    }
}

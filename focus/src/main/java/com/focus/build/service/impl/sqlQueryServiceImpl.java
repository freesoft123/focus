package com.focus.build.service.impl;

import com.focus.build.dao.sqlQueryMapper;
import com.focus.build.service.sqlQueryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;


@Transactional(propagation = Propagation.REQUIRED, isolation = Isolation.DEFAULT)
@Service("sqlQueryService")
public class sqlQueryServiceImpl implements sqlQueryService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private sqlQueryMapper mapper;

    @Transactional(readOnly = true)
    @Override
    public List<Map<String, Object>> sqlQuery(String sql) {
        return mapper.sqlQuery(sql);
    }
}

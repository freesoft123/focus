package com.focus.build.service;

import java.util.List;
import java.util.Map;

public interface sqlQueryService {
    public List<Map<String, Object>> sqlQuery(String sql);
}

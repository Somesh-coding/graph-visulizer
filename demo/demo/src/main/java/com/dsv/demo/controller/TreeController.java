package com.dsv.demo.controller;

import com.dsv.demo.service.TreeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/tree")
@CrossOrigin(origins = "*")
public class TreeController {

    @Autowired
    private TreeService treeService;

    @PostMapping("/root")
    public Map<String, Object> addRoot(@RequestBody Map<String, String> request) {
        String value = request.get("value");
        return treeService.addRoot(value);
    }

    @PostMapping("/node")
    public Map<String, Object> addNode(@RequestBody Map<String, String> request) {
        String parentValue = request.get("parent");
        String childValue = request.get("child");
        return treeService.addNode(parentValue, childValue);
    }

    @DeleteMapping("/node/{value}")
    public Map<String, Object> removeNode(@PathVariable String value) {
        return treeService.removeNode(value);
    }

    @PostMapping("/clear")
    public Map<String, Object> clearTree() {
        return treeService.clearTree();
    }

    @GetMapping
    public Map<String, Object> getTree() {
        return treeService.getTree();
    }

    @GetMapping("/hasRoot")
    public Map<String, Boolean> hasRoot() {
        return Map.of("hasRoot", treeService.hasRoot());
    }
}
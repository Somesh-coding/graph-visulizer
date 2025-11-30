package com.dsv.demo.controller;

import com.dsv.demo.service.LinkedListService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/linkedlist")
@CrossOrigin(origins = "*")
public class LinkedListController {

    @Autowired
    private LinkedListService linkedListService;

    @PostMapping("/node")
    public List<Map<String, String>> addNode(@RequestBody Map<String, String> request) {
        String value = request.get("value");
        linkedListService.addNode(value);
        return linkedListService.getLinkedList();
    }

    @PostMapping("/node/{position}")
    public List<Map<String, String>> addNodeAtPosition(@RequestBody Map<String, String> request,
                                                       @PathVariable int position) {
        String value = request.get("value");
        linkedListService.addNodeAtPosition(value, position);
        return linkedListService.getLinkedList();
    }

    @DeleteMapping("/node/{value}")
    public List<Map<String, String>> removeNode(@PathVariable String value) {
        linkedListService.removeNode(value);
        return linkedListService.getLinkedList();
    }

    @GetMapping
    public List<Map<String, String>> getLinkedList() {
        return linkedListService.getLinkedList();
    }
}
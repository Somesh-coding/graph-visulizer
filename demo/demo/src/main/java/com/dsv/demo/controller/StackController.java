package com.dsv.demo.controller;

import com.dsv.demo.service.StackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/stack")
@CrossOrigin(origins = "*")
public class StackController {

    @Autowired
    private StackService stackService;

    @PostMapping("/push")
    public List<String> push(@RequestBody Map<String, String> request) {
        String value = request.get("value");
        stackService.push(value);
        return stackService.getStack();
    }

    @PostMapping("/pop")
    public List<String> pop() {
        stackService.pop();
        return stackService.getStack();
    }

    @GetMapping
    public List<String> getStack() {
        return stackService.getStack();
    }
}
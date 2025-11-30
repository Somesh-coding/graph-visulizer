package com.dsv.demo.controller;

import com.dsv.demo.service.QueueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/queue")
@CrossOrigin(origins = "*")
public class QueueController {

    @Autowired
    private QueueService queueService;

    @PostMapping("/enqueue")
    public List<String> enqueue(@RequestBody Map<String, String> request) {
        String value = request.get("value");
        queueService.enqueue(value);
        return queueService.getQueue();
    }

    @PostMapping("/dequeue")
    public List<String> dequeue() {
        queueService.dequeue();
        return queueService.getQueue();
    }

    @GetMapping
    public List<String> getQueue() {
        return queueService.getQueue();
    }
}
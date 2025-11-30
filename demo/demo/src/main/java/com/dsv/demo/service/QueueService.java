package com.dsv.demo.service;

import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class QueueService {
    private Queue<String> queue = new LinkedList<>();

    public void enqueue(String value) {
        queue.add(value);
    }

    public String dequeue() {
        return queue.poll();
    }

    public String peek() {
        return queue.peek();
    }

    public List<String> getQueue() {
        return new ArrayList<>(queue);
    }

    public boolean isEmpty() {
        return queue.isEmpty();
    }
}
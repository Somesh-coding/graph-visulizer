package com.dsv.demo.service;

import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class StackService {
    private Stack<String> stack = new Stack<>();

    public void push(String value) {
        stack.push(value);
    }

    public String pop() {
        return stack.isEmpty() ? null : stack.pop();
    }

    public String peek() {
        return stack.isEmpty() ? null : stack.peek();
    }

    public List<String> getStack() {
        return new ArrayList<>(stack);
    }

    public boolean isEmpty() {
        return stack.isEmpty();
    }
}
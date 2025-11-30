package com.dsv.demo.service;

import model.LinkedListNode;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class LinkedListService {
    private LinkedListNode head;

    public void addNode(String value) {
        LinkedListNode newNode = new LinkedListNode(value);
        if (head == null) {
            head = newNode;
        } else {
            LinkedListNode current = head;
            while (current.getNext() != null) {
                current = current.getNext();
            }
            current.setNext(newNode);
        }
    }

    public void addNodeAtPosition(String value, int position) {
        LinkedListNode newNode = new LinkedListNode(value);
        if (position == 0) {
            newNode.setNext(head);
            head = newNode;
            return;
        }

        LinkedListNode current = head;
        for (int i = 0; i < position - 1 && current != null; i++) {
            current = current.getNext();
        }

        if (current != null) {
            newNode.setNext(current.getNext());
            current.setNext(newNode);
        }
    }

    public void removeNode(String value) {
        if (head == null) return;

        if (head.getValue().equals(value)) {
            head = head.getNext();
            return;
        }

        LinkedListNode current = head;
        while (current.getNext() != null && !current.getNext().getValue().equals(value)) {
            current = current.getNext();
        }

        if (current.getNext() != null) {
            current.setNext(current.getNext().getNext());
        }
    }

    public List<Map<String, String>> getLinkedList() {
        List<Map<String, String>> list = new ArrayList<>();
        LinkedListNode current = head;

        while (current != null) {
            Map<String, String> node = new HashMap<>();
            node.put("value", current.getValue());
            list.add(node);
            current = current.getNext();
        }

        return list;
    }
}
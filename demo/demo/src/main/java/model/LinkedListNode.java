package model;

public class LinkedListNode {
    private String value;
    private LinkedListNode next;

    public LinkedListNode(String value) {
        this.value = value;
        this.next = null;
    }

    // Getters and setters
    public String getValue() { return value; }
    public void setValue(String value) { this.value = value; }
    public LinkedListNode getNext() { return next; }
    public void setNext(LinkedListNode next) { this.next = next; }
}
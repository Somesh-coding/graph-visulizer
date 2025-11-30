package com.dsv.demo.service;

import  model.TreeNode;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class TreeService {
    private TreeNode root;

    public Map<String, Object> addRoot(String value) {
        Map<String, Object> response = new HashMap<>();

        if (root != null) {
            response.put("error", "Root already exists. Clear tree to add new root.");
            return response;
        }

        if (value == null || value.trim().isEmpty()) {
            response.put("error", "Root value cannot be empty");
            return response;
        }

        root = new TreeNode(value.trim());
        response.put("success", "Root node '" + value + "' added successfully");
        response.put("tree", getTree());
        return response;
    }

    public Map<String, Object> addNode(String parentValue, String childValue) {
        Map<String, Object> response = new HashMap<>();

        if (root == null) {
            response.put("error", "No root exists. Please add root first.");
            return response;
        }

        if (parentValue == null || parentValue.trim().isEmpty()) {
            response.put("error", "Parent value is required");
            return response;
        }

        if (childValue == null || childValue.trim().isEmpty()) {
            response.put("error", "Child value is required");
            return response;
        }

        parentValue = parentValue.trim();
        childValue = childValue.trim();

        TreeNode parent = findNode(root, parentValue);
        if (parent == null) {
            response.put("error", "Parent node '" + parentValue + "' not found");
            return response;
        }

        // Check if child already exists in the entire tree
        if (findNode(root, childValue) != null) {
            response.put("error", "Node '" + childValue + "' already exists in the tree");
            return response;
        }

        parent.addChild(new TreeNode(childValue));
        response.put("success", "Node '" + childValue + "' added as child of '" + parentValue + "'");
        response.put("tree", getTree());
        return response;
    }

    public Map<String, Object> removeNode(String value) {
        Map<String, Object> response = new HashMap<>();

        if (root == null) {
            response.put("error", "Tree is empty");
            return response;
        }

        if (value == null || value.trim().isEmpty()) {
            response.put("error", "Node value is required");
            return response;
        }

        value = value.trim();

        if (root.getValue().equals(value)) {
            root = null;
            response.put("success", "Root node '" + value + "' removed successfully");
            response.put("tree", getTree());
            return response;
        }

        boolean removed = removeNode(root, value);
        if (removed) {
            response.put("success", "Node '" + value + "' removed successfully");
        } else {
            response.put("error", "Node '" + value + "' not found");
        }
        response.put("tree", getTree());
        return response;
    }

    private boolean removeNode(TreeNode current, String value) {
        if (current == null) return false;

        // Check and remove from children
        boolean removed = current.getChildren().removeIf(child -> child.getValue().equals(value));

        // If not removed from direct children, search in grandchildren
        if (!removed) {
            for (TreeNode child : current.getChildren()) {
                removed = removeNode(child, value);
                if (removed) break;
            }
        }

        return removed;
    }

    private TreeNode findNode(TreeNode current, String value) {
        if (current == null) return null;
        if (current.getValue().equals(value)) return current;

        for (TreeNode child : current.getChildren()) {
            TreeNode found = findNode(child, value);
            if (found != null) return found;
        }
        return null;
    }

    public Map<String, Object> getTree() {
        return treeToMap(root);
    }

    private Map<String, Object> treeToMap(TreeNode node) {
        if (node == null) return null;

        Map<String, Object> nodeMap = new HashMap<>();
        nodeMap.put("value", node.getValue());
        nodeMap.put("id", node.getValue().hashCode()); // Add unique ID

        List<Map<String, Object>> childrenList = new ArrayList<>();
        for (TreeNode child : node.getChildren()) {
            childrenList.add(treeToMap(child));
        }
        nodeMap.put("children", childrenList);

        return nodeMap;
    }

    public Map<String, Object> clearTree() {
        root = null;
        Map<String, Object> response = new HashMap<>();
        response.put("success", "Tree cleared successfully");
        response.put("tree", getTree());
        return response;
    }

    public boolean hasRoot() {
        return root != null;
    }
}
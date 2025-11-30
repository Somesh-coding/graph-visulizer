package com.dsv.demo.service;

import  model.Graph;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class GraphService {
    private Graph graph = new Graph();

    public void addVertex(String vertex) {
        graph.addVertex(vertex);
    }

    public void addEdge(String vertex1, String vertex2) {
        // Check if vertices exist before adding edge
        if (!graph.getVertices().contains(vertex1)) {
            graph.addVertex(vertex1);
        }
        if (!graph.getVertices().contains(vertex2)) {
            graph.addVertex(vertex2);
        }
        graph.addEdge(vertex1, vertex2);
    }

    public void removeVertex(String vertex) {
        graph.removeVertex(vertex);
    }

    public void removeEdge(String vertex1, String vertex2) {
        graph.removeEdge(vertex1, vertex2);
    }

    public Map<String, Object> getGraph() {
        Map<String, Object> response = new HashMap<>();
        response.put("vertices", graph.getVertices());
        response.put("adjacencyList", graph.getAdjacencyList());
        response.put("directed", graph.isDirected());
        return response;
    }

    public void clearGraph() {
        this.graph = new Graph();
    }

    public void setDirected(boolean directed) {
        graph.setDirected(directed);
    }
}
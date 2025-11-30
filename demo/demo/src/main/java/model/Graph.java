package model;

import java.util.*;

public class Graph {
    private Map<String, List<String>> adjacencyList;
    private boolean directed;

    public Graph() {
        this.adjacencyList = new HashMap<>();
        this.directed = false; // Default to undirected
    }

    public void addVertex(String vertex) {
        adjacencyList.putIfAbsent(vertex, new ArrayList<>());
    }

    public void addEdge(String vertex1, String vertex2) {
        adjacencyList.get(vertex1).add(vertex2);
        if (!directed) {
            // For undirected graphs, add reverse edge
            adjacencyList.get(vertex2).add(vertex1);
        }
    }

    public void removeVertex(String vertex) {
        adjacencyList.values().forEach(list -> list.remove(vertex));
        adjacencyList.remove(vertex);
    }

    public void removeEdge(String vertex1, String vertex2) {
        List<String> edges1 = adjacencyList.get(vertex1);
        List<String> edges2 = adjacencyList.get(vertex2);
        if (edges1 != null) edges1.remove(vertex2);
        if (edges2 != null && !directed) edges2.remove(vertex1);
    }

    public Map<String, List<String>> getAdjacencyList() {
        return adjacencyList;
    }

    public List<String> getVertices() {
        return new ArrayList<>(adjacencyList.keySet());
    }

    public List<String> getEdges(String vertex) {
        return adjacencyList.getOrDefault(vertex, new ArrayList<>());
    }

    public boolean isDirected() {
        return directed;
    }

    public void setDirected(boolean directed) {
        this.directed = directed;
    }
}
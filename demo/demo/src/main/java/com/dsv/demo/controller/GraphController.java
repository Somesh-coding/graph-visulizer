package com.dsv.demo.controller;

import com.dsv.demo.service.GraphService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/graph")
@CrossOrigin(origins = "*")
public class GraphController {

    @Autowired
    private GraphService graphService;

    @PostMapping("/vertex")
    public Map<String, Object> addVertex(@RequestBody Map<String, String> request) {
        try {
            String vertex = request.get("vertex");
            graphService.addVertex(vertex);
            return graphService.getGraph();
        } catch (Exception e) {
            return Map.of("error", "Failed to add vertex: " + e.getMessage());
        }
    }

    @PostMapping("/edge")
    public Map<String, Object> addEdge(@RequestBody Map<String, String> request) {
        try {
            String vertex1 = request.get("vertex1");
            String vertex2 = request.get("vertex2");
            graphService.addEdge(vertex1, vertex2);
            return graphService.getGraph();
        } catch (Exception e) {
            return Map.of("error", "Failed to add edge: " + e.getMessage());
        }
    }

    @DeleteMapping("/vertex/{vertex}")
    public Map<String, Object> removeVertex(@PathVariable String vertex) {
        try {
            graphService.removeVertex(vertex);
            return graphService.getGraph();
        } catch (Exception e) {
            return Map.of("error", "Failed to remove vertex: " + e.getMessage());
        }
    }

    @DeleteMapping("/edge")
    public Map<String, Object> removeEdge(@RequestBody Map<String, String> request) {
        try {
            String vertex1 = request.get("vertex1");
            String vertex2 = request.get("vertex2");
            graphService.removeEdge(vertex1, vertex2);
            return graphService.getGraph();
        } catch (Exception e) {
            return Map.of("error", "Failed to remove edge: " + e.getMessage());
        }
    }

    @PostMapping("/clear")
    public Map<String, Object> clearGraph() {
        try {
            graphService.clearGraph();
            return graphService.getGraph();
        } catch (Exception e) {
            return Map.of("error", "Failed to clear graph: " + e.getMessage());
        }
    }

    @PostMapping("/directed")
    public Map<String, Object> setDirected(@RequestBody Map<String, Boolean> request) {
        try {
            boolean directed = request.get("directed");
            graphService.setDirected(directed);
            return graphService.getGraph();
        } catch (Exception e) {
            return Map.of("error", "Failed to set graph type: " + e.getMessage());
        }
    }

    @GetMapping
    public Map<String, Object> getGraph() {
        try {
            return graphService.getGraph();
        } catch (Exception e) {
            return Map.of("error", "Failed to load graph: " + e.getMessage());
        }
    }
}
package server

import (
	"imagine_backend/internal/handler"
	v1 "imagine_backend/internal/handler/v1"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(r *gin.Engine) {
	api := r.Group("/api")
	{
		api.GET("/health", handler.HealthCheck)
	}

	// RAG proxy — consumed by imagine.bo-chat-widget.js
	v1Group := r.Group("/v1")
	{
		v1Group.GET("/kb", v1.ListKBs)
		v1Group.POST("/sessions", v1.CreateSession)
		v1Group.GET("/sessions", v1.ListSessions)
		v1Group.GET("/sessions/:id", v1.GetSessionHistory)
		v1Group.POST("/query", v1.Query)
	}
}

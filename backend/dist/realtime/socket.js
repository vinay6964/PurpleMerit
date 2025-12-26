"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.init_socket = void 0;
const socket_io_1 = require("socket.io");
const redis_adapter_1 = require("@socket.io/redis-adapter");
const redis_1 = require("../config/redis");
const env_1 = require("../config/env");
const event_model_1 = require("../repositories/mongo/event_model");
const logger_1 = require("../config/logger");
const init_socket = (http_server) => {
    const io = new socket_io_1.Server(http_server, {
        cors: { origin: env_1.env_config.cors_origins }
    });
    io.adapter((0, redis_adapter_1.createAdapter)(redis_1.redis_pub, redis_1.redis_sub));
    io.on('connection', (socket) => {
        socket.on('join_workspace', async (data) => {
            socket.join(data.workspace_id);
            io.to(data.workspace_id).emit('user_join', data);
            await event_model_1.CollabEventModel.create({
                workspace_id: data.workspace_id,
                project_id: data.project_id,
                user_id: data.user_id,
                event_type: 'join',
                payload: data
            });
        });
        socket.on('leave_workspace', async (data) => {
            socket.leave(data.workspace_id);
            io.to(data.workspace_id).emit('user_leave', data);
            await event_model_1.CollabEventModel.create({
                workspace_id: data.workspace_id,
                project_id: data.project_id,
                user_id: data.user_id,
                event_type: 'leave',
                payload: data
            });
        });
        socket.on('file_change', async (data) => {
            io.to(data.workspace_id).emit('file_change', data);
            await event_model_1.CollabEventModel.create({
                workspace_id: data.workspace_id,
                project_id: data.project_id,
                user_id: data.user_id,
                event_type: 'file_change',
                payload: data
            });
        });
        socket.on('cursor_update', async (data) => {
            io.to(data.workspace_id).emit('cursor_update', data);
            await event_model_1.CollabEventModel.create({
                workspace_id: data.workspace_id,
                project_id: data.project_id,
                user_id: data.user_id,
                event_type: 'cursor_update',
                payload: data
            });
        });
    });
    io.on('error', (err) => logger_1.app_logger.error({ err }, 'socket_error'));
    return io;
};
exports.init_socket = init_socket;

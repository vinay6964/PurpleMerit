import { Server } from 'socket.io';
import { Server as HttpServer } from 'http';
import { createAdapter } from '@socket.io/redis-adapter';
import { redis_pub, redis_sub } from '../config/redis';
import { env_config } from '../config/env';
import { CollabEventModel } from '../repositories/mongo/event_model';
import { app_logger } from '../config/logger';

export const init_socket = (http_server: HttpServer) => {
  const io = new Server(http_server, {
    cors: { origin: env_config.cors_origins }
  });
  io.adapter(createAdapter(redis_pub, redis_sub));

  io.on('connection', (socket) => {
    socket.on('join_workspace', async (data) => {
      socket.join(data.workspace_id);
      io.to(data.workspace_id).emit('user_join', data);
      await CollabEventModel.create({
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
      await CollabEventModel.create({
        workspace_id: data.workspace_id,
        project_id: data.project_id,
        user_id: data.user_id,
        event_type: 'leave',
        payload: data
      });
    });

    socket.on('file_change', async (data) => {
      io.to(data.workspace_id).emit('file_change', data);
      await CollabEventModel.create({
        workspace_id: data.workspace_id,
        project_id: data.project_id,
        user_id: data.user_id,
        event_type: 'file_change',
        payload: data
      });
    });

    socket.on('cursor_update', async (data) => {
      io.to(data.workspace_id).emit('cursor_update', data);
      await CollabEventModel.create({
        workspace_id: data.workspace_id,
        project_id: data.project_id,
        user_id: data.user_id,
        event_type: 'cursor_update',
        payload: data
      });
    });
  });

  io.on('error', (err) => app_logger.error({ err }, 'socket_error'));
  return io;
};


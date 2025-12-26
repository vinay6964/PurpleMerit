"use client";

import { useEffect, useMemo, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { v4 as uuidv4 } from 'uuid';

const api_base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api/v1';
const ws_base = process.env.NEXT_PUBLIC_WS_BASE || 'http://localhost:4000';

type Project = {
  id: string;
  name: string;
  description?: string;
  workspace_id: string;
};

type Workspace = {
  id: string;
  name: string;
};

type EventItem = {
  type: string;
  detail: string;
};

export default function Dashboard_page() {
  const [workspace_id, set_workspace_id] = useState('');
  const [workspaces, set_workspaces] = useState<Workspace[]>([]);
  const [projects, set_projects] = useState<Project[]>([]);
  const [project_name, set_project_name] = useState('');
  const [job_payload, set_job_payload] = useState('{"code":"print(1)"}');
  const [selected_project, set_selected_project] = useState('');
  const [events, set_events] = useState<EventItem[]>([]);
  const [job_result, set_job_result] = useState('');
  const token = useMemo(() => localStorage.getItem('access_token') || '', []);

  useEffect(() => {
    const load_workspaces = async () => {
      const response = await fetch(`${api_base}/workspaces`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) return;
      const data = await response.json();
      set_workspaces(data.workspaces || []);
      if (data.workspaces?.length) {
        set_workspace_id(data.workspaces[0].id);
      }
    };
    load_workspaces();
  }, [token]);

  useEffect(() => {
    if (!workspace_id) return;
    const load_projects = async () => {
      const response = await fetch(
        `${api_base}/projects?workspace_id=${workspace_id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!response.ok) return;
      const data = await response.json();
      set_projects(data.projects || []);
      if (data.projects?.length) {
        set_selected_project(data.projects[0].id);
      }
    };
    load_projects();
  }, [workspace_id, token]);

  useEffect(() => {
    if (!workspace_id || !token) return;
    const socket: Socket = io(ws_base, {
      transports: ['websocket'],
      auth: { token }
    });
    socket.emit('join_workspace', {
      workspace_id,
      project_id: selected_project,
      user_id: 'web-client'
    });
    const append_event = (type: string, detail: string) =>
      set_events((prev) => [{ type, detail }, ...prev].slice(0, 50));
    socket.on('user_join', (data) =>
      append_event('join', `${data.user_id} joined ${data.workspace_id}`)
    );
    socket.on('user_leave', (data) =>
      append_event('leave', `${data.user_id} left ${data.workspace_id}`)
    );
    socket.on('file_change', (data) =>
      append_event('file', `Change in ${data.project_id}`)
    );
    socket.on('cursor_update', (data) =>
      append_event('cursor', `Cursor moved by ${data.user_id}`)
    );
    return () => {
      socket.emit('leave_workspace', {
        workspace_id,
        project_id: selected_project,
        user_id: 'web-client'
      });
      socket.disconnect();
    };
  }, [workspace_id, selected_project, token]);

  const handle_create_project = async () => {
    const response = await fetch(`${api_base}/projects`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: project_name,
        workspace_id
      })
    });
    if (!response.ok) return;
    const data = await response.json();
    set_projects((prev) => [...prev, data.project]);
    set_project_name('');
  };

  const handle_submit_job = async () => {
    const request_id = uuidv4();
    const response = await fetch(`${api_base}/jobs`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        project_id: selected_project,
        request_id,
        payload: JSON.parse(job_payload || '{}')
      })
    });
    if (!response.ok) {
      set_job_result('Job enqueue failed');
      return;
    }
    const { job } = await response.json();
    const status = await fetch(`${api_base}/jobs/${job.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!status.ok) return;
    const detail = await status.json();
    set_job_result(JSON.stringify(detail, null, 2));
  };

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="card">
        <h2>Workspace</h2>
        <select
          value={workspace_id}
          onChange={(e) => set_workspace_id(e.target.value)}
        >
          {workspaces.map((ws) => (
            <option key={ws.id} value={ws.id}>
              {ws.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <h3>Projects</h3>
          <div className="grid" style={{ gap: 10 }}>
            {projects.map((project) => (
              <button
                key={project.id}
                style={{
                  border:
                    selected_project === project.id
                      ? '1px solid var(--accent)'
                      : undefined
                }}
                onClick={() => set_selected_project(project.id)}
              >
                {project.name}
              </button>
            ))}
          </div>
          <div style={{ marginTop: 12 }} className="grid">
            <input
              placeholder="New project name"
              value={project_name}
              onChange={(e) => set_project_name(e.target.value)}
            />
            <button onClick={handle_create_project}>Create project</button>
          </div>
        </div>
        <div className="card">
          <h3>Async Job</h3>
          <textarea
            rows={4}
            value={job_payload}
            onChange={(e) => set_job_payload(e.target.value)}
          />
          <button style={{ marginTop: 10 }} onClick={handle_submit_job}>
            Execute job
          </button>
          {job_result && (
            <pre style={{ whiteSpace: 'pre-wrap', marginTop: 10 }}>
              {job_result}
            </pre>
          )}
        </div>
      </div>
      <div className="card">
        <h3>Realtime events</h3>
        <div className="grid">
          {events.map((event, idx) => (
            <div key={idx} style={{ color: '#cbd5e1' }}>
              [{event.type}] {event.detail}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


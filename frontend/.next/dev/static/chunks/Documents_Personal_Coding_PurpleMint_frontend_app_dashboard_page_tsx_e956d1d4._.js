(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Dashboard_page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Documents/Personal_Coding/PurpleMint/frontend/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Personal_Coding/PurpleMint/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Personal_Coding/PurpleMint/frontend/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Documents/Personal_Coding/PurpleMint/frontend/node_modules/socket.io-client/build/esm/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$uuid$2f$dist$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__ = __turbopack_context__.i("[project]/Documents/Personal_Coding/PurpleMint/frontend/node_modules/uuid/dist/v4.js [app-client] (ecmascript) <export default as v4>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const api_base = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api/v1';
const ws_base = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_WS_BASE || 'http://localhost:4000';
function Dashboard_page() {
    _s();
    const [workspace_id, set_workspace_id] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [workspaces, set_workspaces] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [projects, set_projects] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [project_name, set_project_name] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [job_payload, set_job_payload] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('{"code":"print(1)"}');
    const [selected_project, set_selected_project] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [events, set_events] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [job_result, set_job_result] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Dashboard_page.useMemo[token]": ()=>localStorage.getItem('access_token') || ''
    }["Dashboard_page.useMemo[token]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Dashboard_page.useEffect": ()=>{
            const load_workspaces = {
                "Dashboard_page.useEffect.load_workspaces": async ()=>{
                    const response = await fetch(`${api_base}/workspaces`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    });
                    if (!response.ok) return;
                    const data = await response.json();
                    set_workspaces(data.workspaces || []);
                    if (data.workspaces?.length) {
                        set_workspace_id(data.workspaces[0].id);
                    }
                }
            }["Dashboard_page.useEffect.load_workspaces"];
            load_workspaces();
        }
    }["Dashboard_page.useEffect"], [
        token
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Dashboard_page.useEffect": ()=>{
            if (!workspace_id) return;
            const load_projects = {
                "Dashboard_page.useEffect.load_projects": async ()=>{
                    const response = await fetch(`${api_base}/projects?workspace_id=${workspace_id}`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    });
                    if (!response.ok) return;
                    const data = await response.json();
                    set_projects(data.projects || []);
                    if (data.projects?.length) {
                        set_selected_project(data.projects[0].id);
                    }
                }
            }["Dashboard_page.useEffect.load_projects"];
            load_projects();
        }
    }["Dashboard_page.useEffect"], [
        workspace_id,
        token
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Dashboard_page.useEffect": ()=>{
            if (!workspace_id || !token) return;
            const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["io"])(ws_base, {
                transports: [
                    'websocket'
                ],
                auth: {
                    token
                }
            });
            socket.emit('join_workspace', {
                workspace_id,
                project_id: selected_project,
                user_id: 'web-client'
            });
            const append_event = {
                "Dashboard_page.useEffect.append_event": (type, detail)=>set_events({
                        "Dashboard_page.useEffect.append_event": (prev)=>[
                                {
                                    type,
                                    detail
                                },
                                ...prev
                            ].slice(0, 50)
                    }["Dashboard_page.useEffect.append_event"])
            }["Dashboard_page.useEffect.append_event"];
            socket.on('user_join', {
                "Dashboard_page.useEffect": (data)=>append_event('join', `${data.user_id} joined ${data.workspace_id}`)
            }["Dashboard_page.useEffect"]);
            socket.on('user_leave', {
                "Dashboard_page.useEffect": (data)=>append_event('leave', `${data.user_id} left ${data.workspace_id}`)
            }["Dashboard_page.useEffect"]);
            socket.on('file_change', {
                "Dashboard_page.useEffect": (data)=>append_event('file', `Change in ${data.project_id}`)
            }["Dashboard_page.useEffect"]);
            socket.on('cursor_update', {
                "Dashboard_page.useEffect": (data)=>append_event('cursor', `Cursor moved by ${data.user_id}`)
            }["Dashboard_page.useEffect"]);
            return ({
                "Dashboard_page.useEffect": ()=>{
                    socket.emit('leave_workspace', {
                        workspace_id,
                        project_id: selected_project,
                        user_id: 'web-client'
                    });
                    socket.disconnect();
                }
            })["Dashboard_page.useEffect"];
        }
    }["Dashboard_page.useEffect"], [
        workspace_id,
        selected_project,
        token
    ]);
    const handle_create_project = async ()=>{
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
        set_projects((prev)=>[
                ...prev,
                data.project
            ]);
        set_project_name('');
    };
    const handle_submit_job = async ()=>{
        const request_id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$uuid$2f$dist$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])();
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
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        if (!status.ok) return;
        const detail = await status.json();
        set_job_result(JSON.stringify(detail, null, 2));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid",
        style: {
            gap: 18
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Workspace"
                    }, void 0, false, {
                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                        lineNumber: 153,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: workspace_id,
                        onChange: (e)=>set_workspace_id(e.target.value),
                        children: workspaces.map((ws)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: ws.id,
                                children: ws.name
                            }, ws.id, false, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 159,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                        lineNumber: 154,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                lineNumber: 152,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid",
                style: {
                    gridTemplateColumns: '1fr 1fr',
                    gap: 16
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Projects"
                            }, void 0, false, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 167,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid",
                                style: {
                                    gap: 10
                                },
                                children: projects.map((project)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        style: {
                                            border: selected_project === project.id ? '1px solid var(--accent)' : undefined
                                        },
                                        onClick: ()=>set_selected_project(project.id),
                                        children: project.name
                                    }, project.id, false, {
                                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginTop: 12
                                },
                                className: "grid",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        placeholder: "New project name",
                                        value: project_name,
                                        onChange: (e)=>set_project_name(e.target.value)
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                        lineNumber: 185,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handle_create_project,
                                        children: "Create project"
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                        lineNumber: 190,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 184,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Async Job"
                            }, void 0, false, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                rows: 4,
                                value: job_payload,
                                onChange: (e)=>set_job_payload(e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 195,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                style: {
                                    marginTop: 10
                                },
                                onClick: handle_submit_job,
                                children: "Execute job"
                            }, void 0, false, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this),
                            job_result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                style: {
                                    whiteSpace: 'pre-wrap',
                                    marginTop: 10
                                },
                                children: job_result
                            }, void 0, false, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 204,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Realtime events"
                    }, void 0, false, {
                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                        lineNumber: 211,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid",
                        children: events.map((event, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Personal_Coding$2f$PurpleMint$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    color: '#cbd5e1'
                                },
                                children: [
                                    "[",
                                    event.type,
                                    "] ",
                                    event.detail
                                ]
                            }, idx, true, {
                                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                        lineNumber: 212,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
                lineNumber: 210,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/Personal_Coding/PurpleMint/frontend/app/dashboard/page.tsx",
        lineNumber: 151,
        columnNumber: 5
    }, this);
}
_s(Dashboard_page, "XyiM+N1H+vBJrEWJOjajNiv8ofk=");
_c = Dashboard_page;
var _c;
__turbopack_context__.k.register(_c, "Dashboard_page");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Documents_Personal_Coding_PurpleMint_frontend_app_dashboard_page_tsx_e956d1d4._.js.map
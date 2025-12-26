"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swagger_spec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swagger_options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'PurpleMint Collaboration API',
            version: '1.0.0'
        },
        servers: [{ url: '/api/v1' }],
        paths: {
            '/auth/register': {
                post: {
                    summary: 'Register user',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        email: { type: 'string' },
                                        password: { type: 'string' },
                                        display_name: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: { '201': { description: 'Created' } }
                }
            },
            '/auth/login': {
                post: {
                    summary: 'Login user',
                    responses: { '200': { description: 'Logged in' } }
                }
            },
            '/workspaces': {
                get: { summary: 'List workspaces', responses: { '200': { description: 'OK' } } },
                post: { summary: 'Create workspace', responses: { '201': { description: 'Created' } } }
            },
            '/projects': {
                get: { summary: 'List projects', responses: { '200': { description: 'OK' } } },
                post: { summary: 'Create project', responses: { '201': { description: 'Created' } } }
            },
            '/jobs': {
                post: { summary: 'Submit job', responses: { '202': { description: 'Queued' } } }
            },
            '/jobs/{job_id}': {
                get: {
                    summary: 'Job status',
                    parameters: [{ name: 'job_id', in: 'path', required: true }],
                    responses: { '200': { description: 'OK' } }
                }
            }
        }
    },
    apis: []
};
exports.swagger_spec = (0, swagger_jsdoc_1.default)(swagger_options);

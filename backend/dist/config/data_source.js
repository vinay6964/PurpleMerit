"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.app_data_source = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const env_1 = require("./env");
const UserEntity_1 = require("../repositories/entities/UserEntity");
const WorkspaceEntity_1 = require("../repositories/entities/WorkspaceEntity");
const ProjectEntity_1 = require("../repositories/entities/ProjectEntity");
const WorkspaceMemberEntity_1 = require("../repositories/entities/WorkspaceMemberEntity");
const InviteEntity_1 = require("../repositories/entities/InviteEntity");
const JobEntity_1 = require("../repositories/entities/JobEntity");
const base_entities = [
    UserEntity_1.UserEntity,
    WorkspaceEntity_1.WorkspaceEntity,
    ProjectEntity_1.ProjectEntity,
    WorkspaceMemberEntity_1.WorkspaceMemberEntity,
    InviteEntity_1.InviteEntity,
    JobEntity_1.JobEntity
];
const sqlite_options = {
    type: 'sqlite',
    database: ':memory:',
    entities: base_entities,
    synchronize: true,
    logging: process.env.NODE_ENV !== 'production'
};
const postgres_options = {
    type: 'postgres',
    url: env_1.env_config.postgres_url,
    entities: base_entities,
    synchronize: true,
    logging: process.env.NODE_ENV !== 'production'
};
exports.app_data_source = new typeorm_1.DataSource(env_1.env_config.db_type === 'sqlite' ? sqlite_options : postgres_options);

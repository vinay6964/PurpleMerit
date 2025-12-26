"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.list_projects = exports.delete_project = exports.update_project = exports.create_project = void 0;
const data_source_1 = require("../config/data_source");
const ProjectEntity_1 = require("../repositories/entities/ProjectEntity");
const WorkspaceMemberEntity_1 = require("../repositories/entities/WorkspaceMemberEntity");
const cache_1 = require("../utils/cache");
const feature_flags_1 = require("../config/feature_flags");
const project_repo = data_source_1.app_data_source.getRepository(ProjectEntity_1.ProjectEntity);
const membership_repo = data_source_1.app_data_source.getRepository(WorkspaceMemberEntity_1.WorkspaceMemberEntity);
const workspace_project_cache_key = (workspace_id) => `workspace:${workspace_id}:projects`;
const create_project = async (params) => {
    const member = await membership_repo.findOne({
        where: { user_id: params.owner_id, workspace_id: params.workspace_id }
    });
    if (!member) {
        throw new Error('not_workspace_member');
    }
    const project = project_repo.create({
        name: params.name,
        description: params.description,
        workspace_id: params.workspace_id,
        owner_id: params.owner_id
    });
    await project_repo.save(project);
    await (0, cache_1.cache_delete)(workspace_project_cache_key(params.workspace_id));
    return project;
};
exports.create_project = create_project;
const update_project = async (project_id, payload) => {
    const project = await project_repo.findOneByOrFail({ id: project_id });
    project.name = payload.name ?? project.name;
    project.description = payload.description ?? project.description;
    await project_repo.save(project);
    await (0, cache_1.cache_delete)(workspace_project_cache_key(project.workspace_id));
    return project;
};
exports.update_project = update_project;
const delete_project = async (project_id) => {
    const project = await project_repo.findOneByOrFail({ id: project_id });
    await project_repo.delete({ id: project_id });
    await (0, cache_1.cache_delete)(workspace_project_cache_key(project.workspace_id));
};
exports.delete_project = delete_project;
const list_projects = async (workspace_id) => {
    if (feature_flags_1.feature_flags.enable_cache) {
        const cached = await (0, cache_1.cache_get_json)(workspace_project_cache_key(workspace_id));
        if (cached)
            return cached;
    }
    const projects = await project_repo.find({
        where: { workspace_id }
    });
    if (feature_flags_1.feature_flags.enable_cache) {
        await (0, cache_1.cache_set_json)(workspace_project_cache_key(workspace_id), projects, 60);
    }
    return projects;
};
exports.list_projects = list_projects;

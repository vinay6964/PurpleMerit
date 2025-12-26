import { app_data_source } from '../config/data_source';
import { ProjectEntity } from '../repositories/entities/ProjectEntity';
import { WorkspaceMemberEntity } from '../repositories/entities/WorkspaceMemberEntity';
import { cache_delete, cache_get_json, cache_set_json } from '../utils/cache';
import { feature_flags } from '../config/feature_flags';

const project_repo = app_data_source.getRepository(ProjectEntity);
const membership_repo = app_data_source.getRepository(WorkspaceMemberEntity);

const workspace_project_cache_key = (workspace_id: string) =>
  `workspace:${workspace_id}:projects`;

export const create_project = async (params: {
  name: string;
  description?: string;
  workspace_id: string;
  owner_id: string;
}) => {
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
  await cache_delete(workspace_project_cache_key(params.workspace_id));
  return project;
};

export const update_project = async (
  project_id: string,
  payload: { name?: string; description?: string }
) => {
  const project = await project_repo.findOneByOrFail({ id: project_id });
  project.name = payload.name ?? project.name;
  project.description = payload.description ?? project.description;
  await project_repo.save(project);
  await cache_delete(workspace_project_cache_key(project.workspace_id));
  return project;
};

export const delete_project = async (project_id: string) => {
  const project = await project_repo.findOneByOrFail({ id: project_id });
  await project_repo.delete({ id: project_id });
  await cache_delete(workspace_project_cache_key(project.workspace_id));
};

export const list_projects = async (workspace_id: string) => {
  if (feature_flags.enable_cache) {
    const cached = await cache_get_json<ProjectEntity[]>(
      workspace_project_cache_key(workspace_id)
    );
    if (cached) return cached;
  }
  const projects = await project_repo.find({
    where: { workspace_id }
  });
  if (feature_flags.enable_cache) {
    await cache_set_json(
      workspace_project_cache_key(workspace_id),
      projects,
      60
    );
  }
  return projects;
};


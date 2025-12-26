import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
import { env_config } from './env';
import { UserEntity } from '../repositories/entities/UserEntity';
import { WorkspaceEntity } from '../repositories/entities/WorkspaceEntity';
import { ProjectEntity } from '../repositories/entities/ProjectEntity';
import { WorkspaceMemberEntity } from '../repositories/entities/WorkspaceMemberEntity';
import { InviteEntity } from '../repositories/entities/InviteEntity';
import { JobEntity } from '../repositories/entities/JobEntity';

const base_entities = [
  UserEntity,
  WorkspaceEntity,
  ProjectEntity,
  WorkspaceMemberEntity,
  InviteEntity,
  JobEntity
];

const sqlite_options: DataSourceOptions = {
  type: 'sqlite',
  database: ':memory:',
  entities: base_entities,
  synchronize: true,
  logging: process.env.NODE_ENV !== 'production'
};

const postgres_options: DataSourceOptions = {
  type: 'postgres',
  url: env_config.postgres_url,
  entities: base_entities,
  synchronize: true,
  logging: process.env.NODE_ENV !== 'production'
};

export const app_data_source = new DataSource(
  env_config.db_type === 'sqlite' ? sqlite_options : postgres_options
);


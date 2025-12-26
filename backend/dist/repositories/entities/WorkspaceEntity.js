"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceEntity = void 0;
const typeorm_1 = require("typeorm");
const UserEntity_1 = require("./UserEntity");
const ProjectEntity_1 = require("./ProjectEntity");
const WorkspaceMemberEntity_1 = require("./WorkspaceMemberEntity");
const InviteEntity_1 = require("./InviteEntity");
let WorkspaceEntity = class WorkspaceEntity {
};
exports.WorkspaceEntity = WorkspaceEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], WorkspaceEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], WorkspaceEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], WorkspaceEntity.prototype, "owner_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => UserEntity_1.UserEntity, (user) => user.owned_workspaces),
    (0, typeorm_1.JoinColumn)({ name: 'owner_id' }),
    __metadata("design:type", UserEntity_1.UserEntity)
], WorkspaceEntity.prototype, "owner", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ProjectEntity_1.ProjectEntity, (project) => project.workspace),
    __metadata("design:type", Array)
], WorkspaceEntity.prototype, "projects", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => WorkspaceMemberEntity_1.WorkspaceMemberEntity, (member) => member.workspace),
    __metadata("design:type", Array)
], WorkspaceEntity.prototype, "members", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => InviteEntity_1.InviteEntity, (invite) => invite.workspace),
    __metadata("design:type", Array)
], WorkspaceEntity.prototype, "invites", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], WorkspaceEntity.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], WorkspaceEntity.prototype, "updated_at", void 0);
exports.WorkspaceEntity = WorkspaceEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'workspaces' })
], WorkspaceEntity);

import { z } from 'zod';

// Basic GitLab types
export const GitLabRepositorySchema = z.object({
  id: z.number().or(z.string()),
  name: z.string(),
  description: z.string().nullable(),
  default_branch: z.string(),
  visibility: z.string().optional(),
  // Other fields optional for flexibility
}).passthrough();

export const GitLabForkSchema = GitLabRepositorySchema;

export const GitLabReferenceSchema = z.object({
  name: z.string(),
  commit: z.object({
    id: z.string(),
    short_id: z.string(),
    title: z.string(),
  }).passthrough(),
}).passthrough();

export const GitLabContentSchema = z.object({
  file_name: z.string(),
  file_path: z.string(),
  size: z.number(),
  encoding: z.string(),
  content: z.string(),
  content_sha256: z.string().optional(),
  ref: z.string().optional(),
  blob_id: z.string().optional(),
  commit_id: z.string().optional(),
  last_commit_id: z.string().optional(),
}).passthrough().or(z.array(z.any()));

export const GitLabCreateUpdateFileResponseSchema = z.object({
  file_path: z.string(),
  branch: z.string(),
}).passthrough();

export const GitLabSearchResponseSchema = z.object({
  count: z.number(),
  items: z.array(GitLabRepositorySchema),
});

export const GitLabTreeSchema = z.any();

export const GitLabCommitSchema = z.object({
  id: z.string(),
  short_id: z.string(),
  title: z.string(),
  message: z.string(),
}).passthrough();

export const GitLabIssueSchema = z.object({
  id: z.number(),
  iid: z.number(),
  title: z.string(),
  description: z.string().nullable(),
}).passthrough();

export const GitLabMergeRequestSchema = z.object({
  id: z.number(),
  iid: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  source_branch: z.string(),
  target_branch: z.string(),
}).passthrough();

// Tool input schemas
export const CreateOrUpdateFileSchema = z.object({
  project_id: z.string().describe("The ID or URL-encoded path of the project"),
  file_path: z.string().describe("Full path to the file"),
  content: z.string().describe("The file content"),
  commit_message: z.string().describe("Commit message"),
  branch: z.string().describe("Name of the branch"),
  previous_path: z.string().optional().describe("Previous path if renaming"),
});

// FIXED: Corrected SearchRepositoriesSchema to match what searchProjects expects 
export const SearchRepositoriesSchema = z.object({
  search: z.string().describe("Search query for project names"),
  page: z.number().optional().default(1).describe("Page number"),
  per_page: z.number().optional().default(20).describe("Results per page"),
});

export const CreateRepositoryOptionsSchema = z.object({
  name: z.string().describe("Name of the new repository"),
  description: z.string().optional().describe("Repository description"),
  visibility: z.enum(['private', 'internal', 'public']).optional().describe("Visibility level"),
  initialize_with_readme: z.boolean().optional().describe("Initialize with README.md"),
});

export const CreateRepositorySchema = CreateRepositoryOptionsSchema;

export const GetFileContentsSchema = z.object({
  project_id: z.string().describe("The ID or URL-encoded path of the project"),
  file_path: z.string().describe("Full path to the file"),
  ref: z.string().optional().describe("Branch name, tag, or commit SHA"),
});

export const FileOperationSchema = z.object({
  file_path: z.string(),
  content: z.string(),
});

export const PushFilesSchema = z.object({
  project_id: z.string().describe("The ID or URL-encoded path of the project"),
  branch: z.string().describe("Name of the branch"),
  commit_message: z.string().describe("Commit message"),
  files: z.array(z.object({
    file_path: z.string().describe("Full path to the file"),
    content: z.string().describe("File content"),
  })).describe("Array of files to push"),
});

export const CreateIssueOptionsSchema = z.object({
  title: z.string().describe("Title of the issue"),
  description: z.string().optional().describe("Description of the issue (supports Markdown)"),
  assignee_ids: z.array(z.number()).optional().describe("Array of user IDs to assign"),
  milestone_id: z.number().optional().describe("ID of the milestone"),
  labels: z.array(z.string()).optional().describe("Array of label names"),
});

// FIXED: Using merge instead of and for better JSON Schema generation
export const CreateIssueSchema = z.object({
  project_id: z.string().describe("The ID or URL-encoded path of the project"),
  title: z.string().describe("Title of the issue"),
  description: z.string().optional().describe("Description of the issue (supports Markdown)"),
  assignee_ids: z.array(z.number()).optional().describe("Array of user IDs to assign"),
  milestone_id: z.number().optional().describe("ID of the milestone"),
  labels: z.array(z.string()).optional().describe("Array of label names"),
});

export const CreateMergeRequestOptionsSchema = z.object({
  title: z.string().describe("Title of the merge request"),
  description: z.string().optional().describe("Description of the merge request"),
  source_branch: z.string().describe("Source branch name"),
  target_branch: z.string().describe("Target branch name"),
  draft: z.boolean().optional().describe("Mark as draft/WIP"),
  allow_collaboration: z.boolean().optional().describe("Allow commits from upstream members"),
});

// FIXED: Using merge instead of and for better JSON Schema generation
export const CreateMergeRequestSchema = z.object({
  project_id: z.string().describe("The ID or URL-encoded path of the project"),
  title: z.string().describe("Title of the merge request"),
  description: z.string().optional().describe("Description of the merge request"),
  source_branch: z.string().describe("Source branch name"),
  target_branch: z.string().describe("Target branch name"),
  draft: z.boolean().optional().describe("Mark as draft/WIP"),
  allow_collaboration: z.boolean().optional().describe("Allow commits from upstream members"),
});

export const ForkRepositorySchema = z.object({
  project_id: z.string().describe("The ID or URL-encoded path of the project to fork"),
  namespace: z.string().optional().describe("Namespace to fork into"),
});

export const CreateBranchOptionsSchema = z.object({
  name: z.string(),
  ref: z.string().optional(),
});

export const CreateBranchSchema = z.object({
  project_id: z.string().describe("The ID or URL-encoded path of the project"),
  branch: z.string().describe("Name of the new branch"),
  ref: z.string().optional().describe("Branch name or commit SHA to create branch from"),
});

// Utility types
export const FileOperation = {
  path: z.string(),
  content: z.string(),
};

export default {
  GitLabRepositorySchema,
  GitLabForkSchema,
  GitLabReferenceSchema,
  GitLabContentSchema,
  GitLabCreateUpdateFileResponseSchema,
  GitLabSearchResponseSchema,
  GitLabTreeSchema,
  GitLabCommitSchema,
  GitLabIssueSchema,
  GitLabMergeRequestSchema,
  CreateOrUpdateFileSchema,
  SearchRepositoriesSchema,
  CreateRepositorySchema,
  GetFileContentsSchema,
  FileOperationSchema,
  PushFilesSchema,
  CreateIssueSchema,
  CreateMergeRequestSchema,
  ForkRepositorySchema,
  CreateBranchSchema,
};

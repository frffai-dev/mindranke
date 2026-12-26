import type { DataTag, DefinedInitialDataOptions, DefinedUseQueryResult, QueryClient, QueryKey, UndefinedInitialDataOptions, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { Attempt, DraftInput, Group, GroupInput, HandleInput, HealthStatus, Membership, Message, PostInput, Profile, Result, Submission } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: Parameters<typeof customFetch>[1]) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof healthCheck>>, TError, Awaited<ReturnType<typeof healthCheck>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof healthCheck>>, TError, Awaited<ReturnType<typeof healthCheck>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getGetQuestionsUrl: () => string;
export declare const getQuestions: (options?: Parameters<typeof customFetch>[1]) => Promise<Attempt>;
export declare const getGetQuestionsQueryKey: () => readonly ["/api/questions"];
export declare const getGetQuestionsQueryOptions: <TData = Awaited<ReturnType<typeof getQuestions>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getQuestions>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getQuestions>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type GetQuestionsQueryResult = NonNullable<Awaited<ReturnType<typeof getQuestions>>>;
export type GetQuestionsQueryError = ErrorType<unknown>;
export declare function useGetQuestions<TData = Awaited<ReturnType<typeof getQuestions>>, TError = ErrorType<unknown>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getQuestions>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof getQuestions>>, TError, Awaited<ReturnType<typeof getQuestions>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useGetQuestions<TData = Awaited<ReturnType<typeof getQuestions>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getQuestions>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof getQuestions>>, TError, Awaited<ReturnType<typeof getQuestions>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useGetQuestions<TData = Awaited<ReturnType<typeof getQuestions>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getQuestions>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getSubmitTestUrl: () => string;
export declare const submitTest: (submission: Submission, options?: Parameters<typeof customFetch>[1]) => Promise<Result>;
export declare const getSubmitTestMutationKey: () => readonly ["submitTest"];
export declare const getSubmitTestMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitTest>>, TError, SubmitTestMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof submitTest>>, TError, SubmitTestMutationVariables, TContext>;
export type SubmitTestMutationResult = NonNullable<Awaited<ReturnType<typeof submitTest>>>;
export type SubmitTestMutationBody = BodyType<Submission>;
export type SubmitTestMutationError = ErrorType<unknown>;
export type SubmitTestMutationVariables = {
    data: BodyType<Submission>;
};
export declare const useSubmitTest: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof submitTest>>, TError, SubmitTestMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof submitTest>>, TError, SubmitTestMutationVariables, TContext>;
export declare const getGetProfileUrl: () => string;
export declare const getProfile: (options?: Parameters<typeof customFetch>[1]) => Promise<Profile>;
export declare const getGetProfileQueryKey: () => readonly ["/api/me"];
export declare const getGetProfileQueryOptions: <TData = Awaited<ReturnType<typeof getProfile>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProfile>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getProfile>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type GetProfileQueryResult = NonNullable<Awaited<ReturnType<typeof getProfile>>>;
export type GetProfileQueryError = ErrorType<unknown>;
export declare function useGetProfile<TData = Awaited<ReturnType<typeof getProfile>>, TError = ErrorType<unknown>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProfile>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof getProfile>>, TError, Awaited<ReturnType<typeof getProfile>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useGetProfile<TData = Awaited<ReturnType<typeof getProfile>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProfile>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof getProfile>>, TError, Awaited<ReturnType<typeof getProfile>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useGetProfile<TData = Awaited<ReturnType<typeof getProfile>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getProfile>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getRenameMemberUrl: () => string;
export declare const renameMember: (handleInput: HandleInput, options?: Parameters<typeof customFetch>[1]) => Promise<Profile>;
export declare const getRenameMemberMutationKey: () => readonly ["renameMember"];
export declare const getRenameMemberMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof renameMember>>, TError, RenameMemberMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof renameMember>>, TError, RenameMemberMutationVariables, TContext>;
export type RenameMemberMutationResult = NonNullable<Awaited<ReturnType<typeof renameMember>>>;
export type RenameMemberMutationBody = BodyType<HandleInput>;
export type RenameMemberMutationError = ErrorType<unknown>;
export type RenameMemberMutationVariables = {
    data: BodyType<HandleInput>;
};
export declare const useRenameMember: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof renameMember>>, TError, RenameMemberMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof renameMember>>, TError, RenameMemberMutationVariables, TContext>;
export declare const getListGroupsUrl: () => string;
export declare const listGroups: (options?: Parameters<typeof customFetch>[1]) => Promise<Group[]>;
export declare const getListGroupsQueryKey: () => readonly ["/api/groups"];
export declare const getListGroupsQueryOptions: <TData = Awaited<ReturnType<typeof listGroups>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGroups>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listGroups>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type ListGroupsQueryResult = NonNullable<Awaited<ReturnType<typeof listGroups>>>;
export type ListGroupsQueryError = ErrorType<unknown>;
export declare function useListGroups<TData = Awaited<ReturnType<typeof listGroups>>, TError = ErrorType<unknown>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGroups>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof listGroups>>, TError, Awaited<ReturnType<typeof listGroups>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useListGroups<TData = Awaited<ReturnType<typeof listGroups>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGroups>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof listGroups>>, TError, Awaited<ReturnType<typeof listGroups>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useListGroups<TData = Awaited<ReturnType<typeof listGroups>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listGroups>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getCreateGroupUrl: () => string;
export declare const createGroup: (groupInput: GroupInput, options?: Parameters<typeof customFetch>[1]) => Promise<Group>;
export declare const getCreateGroupMutationKey: () => readonly ["createGroup"];
export declare const getCreateGroupMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createGroup>>, TError, CreateGroupMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createGroup>>, TError, CreateGroupMutationVariables, TContext>;
export type CreateGroupMutationResult = NonNullable<Awaited<ReturnType<typeof createGroup>>>;
export type CreateGroupMutationBody = BodyType<GroupInput>;
export type CreateGroupMutationError = ErrorType<unknown>;
export type CreateGroupMutationVariables = {
    data: BodyType<GroupInput>;
};
export declare const useCreateGroup: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createGroup>>, TError, CreateGroupMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof createGroup>>, TError, CreateGroupMutationVariables, TContext>;
export declare const getSetMembershipUrl: () => string;
export declare const setMembership: (membership: Membership, options?: Parameters<typeof customFetch>[1]) => Promise<Group>;
export declare const getSetMembershipMutationKey: () => readonly ["setMembership"];
export declare const getSetMembershipMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof setMembership>>, TError, SetMembershipMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof setMembership>>, TError, SetMembershipMutationVariables, TContext>;
export type SetMembershipMutationResult = NonNullable<Awaited<ReturnType<typeof setMembership>>>;
export type SetMembershipMutationBody = BodyType<Membership>;
export type SetMembershipMutationError = ErrorType<unknown>;
export type SetMembershipMutationVariables = {
    data: BodyType<Membership>;
};
export declare const useSetMembership: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof setMembership>>, TError, SetMembershipMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof setMembership>>, TError, SetMembershipMutationVariables, TContext>;
export declare const getListMessagesUrl: () => string;
export declare const listMessages: (options?: Parameters<typeof customFetch>[1]) => Promise<Message[]>;
export declare const getListMessagesQueryKey: () => readonly ["/api/chat"];
export declare const getListMessagesQueryOptions: <TData = Awaited<ReturnType<typeof listMessages>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMessages>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listMessages>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type ListMessagesQueryResult = NonNullable<Awaited<ReturnType<typeof listMessages>>>;
export type ListMessagesQueryError = ErrorType<unknown>;
export declare function useListMessages<TData = Awaited<ReturnType<typeof listMessages>>, TError = ErrorType<unknown>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMessages>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof listMessages>>, TError, Awaited<ReturnType<typeof listMessages>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useListMessages<TData = Awaited<ReturnType<typeof listMessages>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMessages>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof listMessages>>, TError, Awaited<ReturnType<typeof listMessages>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useListMessages<TData = Awaited<ReturnType<typeof listMessages>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMessages>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getSendMessageUrl: () => string;
export declare const sendMessage: (postInput: PostInput, options?: Parameters<typeof customFetch>[1]) => Promise<Message>;
export declare const getSendMessageMutationKey: () => readonly ["sendMessage"];
export declare const getSendMessageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendMessage>>, TError, SendMessageMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sendMessage>>, TError, SendMessageMutationVariables, TContext>;
export type SendMessageMutationResult = NonNullable<Awaited<ReturnType<typeof sendMessage>>>;
export type SendMessageMutationBody = BodyType<PostInput>;
export type SendMessageMutationError = ErrorType<unknown>;
export type SendMessageMutationVariables = {
    data: BodyType<PostInput>;
};
export declare const useSendMessage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendMessage>>, TError, SendMessageMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof sendMessage>>, TError, SendMessageMutationVariables, TContext>;
export declare const getSaveDraftUrl: () => string;
export declare const saveDraft: (draftInput: DraftInput, options?: Parameters<typeof customFetch>[1]) => Promise<void>;
export declare const getSaveDraftMutationKey: () => readonly ["saveDraft"];
export declare const getSaveDraftMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof saveDraft>>, TError, SaveDraftMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof saveDraft>>, TError, SaveDraftMutationVariables, TContext>;
export type SaveDraftMutationResult = NonNullable<Awaited<ReturnType<typeof saveDraft>>>;
export type SaveDraftMutationBody = BodyType<DraftInput>;
export type SaveDraftMutationError = ErrorType<unknown>;
export type SaveDraftMutationVariables = {
    data: BodyType<DraftInput>;
};
export declare const useSaveDraft: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof saveDraft>>, TError, SaveDraftMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof saveDraft>>, TError, SaveDraftMutationVariables, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { TimeBlock, BlockFormData } from '../types/block.types';
import toast from 'react-hot-toast';

export function useBlocks() {
  return useQuery({
    queryKey: ['blocks'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blocks')
        .select('*')
        .order('date', { ascending: true });

      if (error) throw error;
      return data as TimeBlock[];
    },
  });
}

export function useCreateBlock() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (blockData: BlockFormData) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('blocks')
        .insert([{ ...blockData, user_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      return data as TimeBlock;
    },
    onMutate: async (blockData) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['blocks'] });

      // Snapshot previous value
      const previousBlocks = queryClient.getQueryData<TimeBlock[]>(['blocks']);

      // Get user for optimistic block
      const { data: { user } } = await supabase.auth.getUser();

      // Create optimistic block with temporary ID
      const tempId = `temp-${Date.now()}-${Math.random()}`;
      const optimisticBlock: TimeBlock = {
        id: tempId,
        user_id: user?.id || '',
        ...blockData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // Optimistically add to cache
      queryClient.setQueryData<TimeBlock[]>(['blocks'], (old) => {
        return old ? [...old, optimisticBlock] : [optimisticBlock];
      });

      return { previousBlocks, tempId };
    },
    onError: (error: any, variables, context) => {
      // Rollback on error
      if (context?.previousBlocks) {
        queryClient.setQueryData(['blocks'], context.previousBlocks);
      }
      toast.error(error.message || 'Failed to create time block');
    },
    onSuccess: (data, variables, context) => {
      // Replace temporary block with real block from server
      queryClient.setQueryData<TimeBlock[]>(['blocks'], (old) => {
        if (!old) return [data];
        return old.map(block =>
          block.id === context?.tempId ? data : block
        );
      });
      toast.success('Time block added!');
    },
    onSettled: () => {
      // Final refetch to ensure everything is in sync
      queryClient.invalidateQueries({ queryKey: ['blocks'] });
    },
  });
}

export function useUpdateBlock() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<BlockFormData> }) => {
      const { data: updated, error } = await supabase
        .from('blocks')
        .update(data)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return updated as TimeBlock;
    },
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['blocks'] });

      // Snapshot previous value
      const previousBlocks = queryClient.getQueryData<TimeBlock[]>(['blocks']);

      // Optimistically update cache
      queryClient.setQueryData<TimeBlock[]>(['blocks'], (old) => {
        if (!old) return old;
        return old.map(block =>
          block.id === id ? { ...block, ...data } : block
        );
      });

      // Return context with snapshot
      return { previousBlocks };
    },
    onError: (error: any, variables, context) => {
      // Rollback on error
      if (context?.previousBlocks) {
        queryClient.setQueryData(['blocks'], context.previousBlocks);
      }
      toast.error(error.message || 'Failed to update time block');
    },
    onSuccess: (updatedBlock) => {
      // Immediately update cache with server response
      queryClient.setQueryData<TimeBlock[]>(['blocks'], (old) => {
        if (!old) return [updatedBlock];
        return old.map(block =>
          block.id === updatedBlock.id ? updatedBlock : block
        );
      });
      toast.success('Time block updated!');
    },
    onSettled: () => {
      // Final refetch to ensure everything is in sync
      queryClient.invalidateQueries({ queryKey: ['blocks'] });
    },
  });
}

export function useDeleteBlock() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('blocks')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onMutate: async (id) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['blocks'] });

      // Snapshot previous value
      const previousBlocks = queryClient.getQueryData<TimeBlock[]>(['blocks']);

      // Optimistically remove from cache
      queryClient.setQueryData<TimeBlock[]>(['blocks'], (old) => {
        if (!old) return old;
        return old.filter(block => block.id !== id);
      });

      return { previousBlocks };
    },
    onError: (error: any, variables, context) => {
      // Rollback on error
      if (context?.previousBlocks) {
        queryClient.setQueryData(['blocks'], context.previousBlocks);
      }
      toast.error(error.message || 'Failed to delete time block');
    },
    onSuccess: () => {
      toast.success('Time block deleted');
    },
    onSettled: () => {
      // Refetch to ensure sync with server
      queryClient.invalidateQueries({ queryKey: ['blocks'] });
    },
  });
}

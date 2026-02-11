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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blocks'] });
      toast.success('Time block added!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create time block');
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blocks'] });
      toast.success('Time block updated!');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update time block');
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blocks'] });
      toast.success('Time block deleted');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete time block');
    },
  });
}

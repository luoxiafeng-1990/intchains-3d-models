# Graph Report - linux-mm-src  (2026-11-26)

## Corpus Check
- Large corpus: 128 files · ~569,105 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 6642 nodes · 18799 edges · 179 communities (173 shown, 6 thin omitted)
- Extraction: 79% EXTRACTED · 21% INFERRED · 0% AMBIGUOUS · INFERRED: 3995 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29
- Community 30
- Community 31
- Community 32
- Community 33
- Community 34
- Community 35
- Community 36
- Community 37
- Community 38
- Community 39
- Community 40
- Community 41
- Community 42
- Community 43
- Community 44
- Community 45
- Community 46
- Community 47
- Community 48
- Community 49
- Community 50
- Community 51
- Community 52
- Community 53
- Community 54
- Community 55
- Community 56
- Community 57
- Community 58
- Community 59
- Community 60
- Community 61
- Community 62
- Community 63
- Community 64
- Community 65
- Community 66
- Community 67
- Community 68
- Community 69
- Community 70
- Community 71
- Community 72
- Community 73
- Community 74
- Community 75
- Community 76
- Community 77
- Community 78
- Community 79
- Community 80
- Community 81
- Community 82
- Community 83
- Community 84
- Community 85
- Community 86
- Community 87
- Community 88
- Community 89
- Community 90
- Community 91
- Community 92
- Community 93
- Community 94
- Community 95
- Community 96
- Community 97
- Community 98
- Community 99
- Community 100
- Community 101
- Community 102
- Community 103
- Community 104
- Community 105
- Community 106
- Community 107
- Community 108
- Community 109
- Community 110
- Community 111
- Community 112
- Community 113
- Community 114
- Community 115
- Community 116
- Community 117
- Community 118
- Community 119
- Community 120
- Community 121
- Community 122
- Community 123
- Community 124
- Community 125
- Community 126
- Community 127
- Community 128
- Community 129
- Community 130
- Community 131
- Community 132
- Community 133
- Community 134
- Community 135
- Community 136
- Community 137
- Community 138
- Community 139
- Community 140
- Community 142
- Community 143
- Community 144
- Community 145
- Community 146
- Community 147
- Community 148
- Community 149
- Community 150
- Community 151
- Community 152
- Community 153
- Community 154
- Community 155
- Community 156
- Community 157
- Community 158
- Community 159
- Community 160
- Community 161
- Community 162
- Community 163
- Community 164
- Community 165
- Community 166
- Community 167
- Community 168
- Community 169
- Community 170
- Community 171
- Community 172
- Community 173
- Community 174
- Community 175
- Community 176

## God Nodes (most connected - your core abstractions)
1. `folio_nr_pages()` - 93 edges
2. `kfree()` - 88 edges
3. `folio_put()` - 64 edges
4. `swp_entry_t` - 61 edges
5. `vm_fault_t` - 61 edges
6. `pg_data_t` - 61 edges
7. `mem_cgroup_disabled()` - 50 edges
8. `folio_unlock()` - 47 edges
9. `node_stat_item` - 46 edges
10. `do_swap_page()` - 44 edges
11. `mem_cgroup_from_css()` - 40 edges
12. `mte_node_type()` - 40 edges
13. `mem_cgroup` - 39 edges
14. `page_zone()` - 39 edges
15. `NODE_DATA()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `carveout_heap_mmap()` --calls--> `pgprot_writecombine()`  [INFERRED]
  drivers/dma-buf/heaps/carveout_heap.c → arch/riscv/include/asm/pgtable.h
- `setup_bootmem()` --calls--> `set_max_mapnr()`  [INFERRED]
  arch/riscv/mm/init.c → include/linux/mm.h
- `dma_heap_open()` --calls--> `xa_load()`  [INFERRED]
  drivers/dma-buf/dma-heap.c → lib/xarray.c
- `cma_heap_attach()` --calls--> `kfree()`  [INFERRED]
  drivers/dma-buf/heaps/cma_heap.c → mm/slab_common.c
- `cma_heap_detach()` --calls--> `kfree()`  [INFERRED]
  drivers/dma-buf/heaps/cma_heap.c → mm/slab_common.c

## Import Cycles
- None detected.

## Communities (179 total, 6 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (117): mm_pud_folded(), arch_dma_prep_coherent(), alloc_pmd_late(), alloc_pte_late(), __kernel_map_pages(), set_direct_map_default_noflush(), set_direct_map_invalid_noflush(), arch_is_platform_page() (+109 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (147): mem_cgroup_from_css(), mem_cgroup_from_seq(), alloc_mem_cgroup_per_node_info(), do_flush_stats(), drain_all_stock(), drain_stock(), flush_memcg_stats_dwork(), high_work_func() (+139 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (146): folio_matches_lruvec(), lruvec_memcg(), mem_cgroup_below_low(), mem_cgroup_below_min(), mem_cgroup_online(), mem_cgroup_put(), mem_cgroup_tryget(), mem_cgroup_trylock_pages() (+138 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (131): pte_mkdirty(), pte_mkyoung(), pte_none(), pte_same(), ptep_set_access_flags(), update_mmu_cache_range(), carveout_heap_vm_fault(), cma_heap_vm_fault() (+123 more)

### Community 4 - "Community 4"
Cohesion: 0.02
Nodes (83): bdi_writeback, cgroup_subsys_state, count_memcg_events(), __count_memcg_events(), count_memcg_folio_events(), count_memcg_page_event(), __dec_lruvec_kmem_state(), deferred_split (+75 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (98): folio_shift(), folio_size(), filemap_fdatawait(), filemap_get_folio(), filemap_range_needs_writeback(), filler_t, folio_contains(), folio_mkwrite_check_truncate() (+90 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (88): folio_zone(), page_cpupid_reset_last(), set_page_address(), is_highmem(), is_highmem_idx(), NODE_DATA(), zone_is_zone_device(), zone_set_nid() (+80 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (56): mt_cache_shrink(), free_pages(), dump_unreclaimable_slab(), kmem_cache_shrink(), add_location(), alloc_loc_track(), calc_slab_order(), calculate_order() (+48 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (80): address_space, bdi_writeback, __bitwise, fgf_set_order(), file, file_sample_sb_err(), filemap_alloc_folio(), filemap_check_wb_err() (+72 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (76): p4d_bad(), p4d_clear(), p4d_none(), p4d_offset(), p4d_page(), _p4d_pfn(), p4d_pgtable(), p4d_present() (+68 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (85): arch_free_page(), PageMemcgKmem(), page_mapcount_reset(), is_zone_movable_page(), page_zonenum(), zone_managed_pages(), free_area_empty(), alloc_pages_exact() (+77 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (88): folio_order(), get_offset(), max_index(), node_any_mark(), node_clear_mark(), node_get_mark(), node_get_marks(), node_mark_all() (+80 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (84): pud_page(), pud_pfn(), dma_proxy_uva_to_phys(), arch_make_page_accessible(), folio_is_longterm_pinnable(), folio_put_refs(), gup_can_follow_protnone(), is_zero_folio() (+76 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (65): mm_populate(), update_hiwater_vm(), vma_pages(), acct_stack_growth(), anon_vma_compatible(), anon_vma_interval_tree_post_update_vma(), anon_vma_interval_tree_pre_update_vma(), arch_get_unmapped_area() (+57 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (83): compound_nr(), is_migrate_movable(), isolate_mode_t, zone_end_pfn(), __ClearPageMovable(), __compact_finished(), compact_finished(), compact_lock_irqsave() (+75 more)

### Community 15 - "Community 15"
Cohesion: 0.04
Nodes (62): __alloc_size(), arch_slab_minalign(), kfree_bulk(), __kmalloc_index(), kmalloc_type(), maple_tree_init(), ptlock_cache_init(), anon_vma_init() (+54 more)

### Community 16 - "Community 16"
Cohesion: 0.03
Nodes (30): mark_rodata_ro(), arch_parse_debug_rodata(), console_on_rootfs(), do_basic_setup(), do_ctors(), do_initcall_level(), do_initcalls(), do_one_initcall() (+22 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (65): pud_none(), pmd_none(), pte_huge(), pte_present(), huge_pte_alloc(), preallocate_pgd_pages_range(), mm_inc_nr_pmds(), mm_inc_nr_ptes() (+57 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (78): folio_memcg(), mem_cgroup_is_root(), mem_cgroup_track_foreign_dirty(), memcg_memory_event, MEMCG_HIGH, MEMCG_LOW, MEMCG_MAX, MEMCG_NR_MEMORY_EVENTS (+70 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (64): page_pgdat(), vmstat_item_in_bytes(), vmstat_item_print_in_thp(), first_online_pgdat(), next_online_pgdat(), next_zone(), page_cpupid_xchg_last(), all_vm_events() (+56 more)

### Community 20 - "Community 20"
Cohesion: 0.03
Nodes (55): flush_icache_mm(), address_space, anon_vma_name, kref, name, encode_page(), encoded_page, folio (+47 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (42): add_list(), add_list_tail(), del_node(), delete_list(), new_node(), split_node(), vipdrv_alloc_mgt_heap_alloc(), vipdrv_alloc_mgt_heap_free() (+34 more)

### Community 22 - "Community 22"
Cohesion: 0.03
Nodes (59): folio_entire_mapcount(), total_mapcount(), address_space, alloc_context, highest_zoneidx, migratetype, nodemask, preferred_zoneref (+51 more)

### Community 23 - "Community 23"
Cohesion: 0.03
Nodes (53): dev_pagemap, first_zones_zonelist(), free_area, free_list, nr_free, hlist_nulls_node, is_active_lru(), list_head (+45 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (56): pfn_pgd(), _pgd_pfn(), alloc_p4d_early(), alloc_p4d_fixmap(), alloc_p4d_late(), alloc_pmd_early(), alloc_pmd_fixmap(), alloc_pte_early() (+48 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (65): folio_mapped(), folio_lock(), folio_trylock(), mapping_release_always(), filemap_page_mkwrite(), filemap_release_folio(), folio_unlock(), next_uptodate_folio() (+57 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (58): get_vm_area_size(), kmemleak_free(), kmem_valid_obj(), mem_dump_obj(), augment_tree_propagate_check(), compute_subtree_max_size(), delayed_vfree_work(), drain_vmap_area_work() (+50 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (67): add_scan_area(), color_gray(), color_white(), __create_object(), create_object(), create_object_phys(), __delete_object(), delete_object_full() (+59 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (59): mm_destroy_cid(), free_mem_cgroup_per_node_info(), zone_pcp_reset(), __alloc_percpu_gfp(), __alloc_reserved_percpu(), free_percpu(), __is_kernel_percpu_address(), is_kernel_percpu_address() (+51 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (60): has_svnapot(), pte_dirty(), pte_napot(), pte_young(), ptep_get_and_clear(), arch_make_huge_pte(), get_clear_contig(), get_clear_contig_flush() (+52 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (60): pfn_pte(), pmd_clear(), pmd_dirty(), pmd_mkclean(), pmd_mkdirty(), pmd_mkhuge(), pmd_mkinvalid(), pmd_mkold() (+52 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (62): setup_bootmem(), early_init_dt_reserve_memory(), early_init_fdt_scan_reserved_mem(), fdt_reserve_elfcorehdr(), memblock_set_region_node(), __alloc_bootmem_huge_page(), hugetlb_cma_reserve(), __find_max_addr() (+54 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (62): page_zone(), set_page_guard(), migratetype_is_mergeable(), zone_spans_pfn(), find_subpage(), PageHuge(), buddy_order(), find_buddy_page_pfn() (+54 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (52): mt_height(), ma_max_gap(), ma_meta(), ma_meta_end(), ma_set_meta_gap(), mab_calc_split(), mab_middle_node(), mab_no_null_split() (+44 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (57): folio_lruvec(), folio_lruvec_lock(), folio_memcg_rcu(), lruvec_page_state(), lruvec_page_state_local(), mem_cgroup_disabled(), mem_cgroup_lruvec(), mem_cgroup_protection() (+49 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (43): coalesce_file_region(), demote_pool_huge_page(), demote_size_show(), demote_store(), free_hugepages_show(), get_file_region_entry_from_cache(), has_same_uncharge_info(), hugetlb_cma_check() (+35 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (54): void(), get_node(), slab_nid(), slab_test_pfmemalloc(), acquire_slab(), add_full(), add_partial(), alloc_single_from_new_slab() (+46 more)

### Community 37 - "Community 37"
Cohesion: 0.12
Nodes (53): addr_check(), adjust_ddr_port_priority(), apply_fdt_params(), axi_priority_enable(), axi_r_priority(), axi_w_priority(), cdns_ddr_probe(), confirm_ddr_device() (+45 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (37): get_mm_counter(), get_mm_rss(), mm_pgtables_bytes(), reset_mm_hiwater_rss(), oom_task_origin(), mem_cgroup_print_oom_context(), mem_cgroup_print_oom_group(), mem_cgroup_scan_tasks() (+29 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (36): dma_buf_attach(), __dma_buf_begin_cpu_access(), dma_buf_begin_cpu_access(), dma_buf_deinit(), dma_buf_detach(), dma_buf_dynamic_attach(), dma_buf_end_cpu_access(), dma_buf_export_sync_file() (+28 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (50): early_section(), __nr_to_section(), pfn_in_present_section(), __pfn_to_section(), pfn_to_section_nr(), section_nr_to_pfn(), valid_section(), valid_section_nr() (+42 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (37): parse_dtb(), dt_mem_next_cell(), early_init_dt_add_memory_arch(), early_init_dt_alloc_memory_arch(), early_init_dt_check_for_elfcorehdr(), early_init_dt_check_for_initrd(), early_init_dt_check_for_usable_mem_range(), __early_init_dt_declare_initrd() (+29 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (50): arch_alloc_page(), set_page_private(), tsk_is_oom_victim(), prep_compound_tail(), alloc_flags_nofragment(), __alloc_pages(), __alloc_pages_bulk(), __alloc_pages_cpuset_fallback() (+42 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (43): vmemmap_populate(), vmemmap_can_optimize(), altmap_alloc_block_buf(), compound_section_tail_page(), __earlyonly_bootmem_alloc(), pmd_init(), __populate_section_memmap(), pud_init() (+35 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (30): carveout_heap_init(), carveout_heap_setup(), of_reserved_mem_lookup(), gen_pool_add(), gen_pool_add_virt(), gen_pool_alloc(), gen_pool_alloc_algo(), gen_pool_alloc_owner() (+22 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (48): count_objcg_event(), __folio_memcg(), folio_memcg_kmem(), __folio_objcg(), get_mem_cgroup_from_objcg(), memcg_kmem_online(), mod_memcg_state(), obj_cgroup_get() (+40 more)

### Community 46 - "Community 46"
Cohesion: 0.18
Nodes (50): ma_data_end(), ma_dead_node(), ma_gaps(), ma_is_dense(), ma_is_root(), ma_meta_gap(), ma_pivots(), ma_slots() (+42 more)

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (31): dma_buf_mmap(), pages_identical(), totalram_pages(), hugetlb_total_pages(), __account_locked_vm(), account_locked_vm(), arch_mmap_rnd(), arch_pick_mmap_layout() (+23 more)

### Community 48 - "Community 48"
Cohesion: 0.11
Nodes (48): mas_set(), __mas_set_range(), mas_set_range(), vm_flags_clear(), vm_flags_set(), vma_iter_addr(), vma_iter_invalidate(), vma_iter_next_range() (+40 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (39): vma_is_temporary_stack(), anon_vma_lock_read(), anon_vma_lock_write(), anon_vma_merge(), anon_vma_trylock_read(), anon_vma_unlock_write(), folio_mkclean(), get_anon_vma() (+31 more)

### Community 50 - "Community 50"
Cohesion: 0.04
Nodes (45): mem_cgroup, css, event_list, event_list_lock, events_file, events_local_file, high_work, kmem (+37 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (23): dma_heap_add(), carveout_heap_vmap(), carveout_heap_vunmap(), __add_cma_heap(), add_default_cma_heap(), cma_heap_attach(), cma_heap_detach(), cma_heap_do_vmap() (+15 more)

### Community 52 - "Community 52"
Cohesion: 0.04
Nodes (46): node_stat_item, NR_ACTIVE_ANON, NR_ACTIVE_FILE, NR_ANON_MAPPED, NR_ANON_THPS, NR_DIRTIED, NR_FILE_DIRTY, NR_FILE_MAPPED (+38 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (21): bmode_is_pxe(), board_early_init_r(), board_init_f(), board_late_init(), check_product(), choose_ddr_interleave_dtbo(), confirm_ddr_size(), cpu_init_before_cache() (+13 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (25): lp_aref_enable(), lpddr4_data_retention_ctrl(), lpddr4_enter_srpd(), lpddr4_exit_pd(), lpddr4_lowpower_param(), lpddr4_lp_srpd(), lpddr4_lp_srpd_test(), lpddr4_lp_srpu() (+17 more)

### Community 55 - "Community 55"
Cohesion: 0.11
Nodes (41): slab_address(), slab_order(), slab_size(), alloc_consistency_checks(), alloc_debug_processing(), check_bytes_and_report(), check_object(), check_pad_bytes() (+33 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (29): mm_account_reclaimed_pages(), cache_from_obj(), cache_random_seq_create(), free_large_kmalloc(), kmem_cache_debug_flags(), print_tracking(), __slab_clear_pfmemalloc(), slab_post_alloc_hook() (+21 more)

### Community 57 - "Community 57"
Cohesion: 0.06
Nodes (16): add_kernel_resources(), add_resource(), free_initmem(), init_resources(), setup_arch(), cbo_get_block_size(), flush_icache_all(), flush_icache_pte() (+8 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (37): folio_lruvec_lock_irqsave(), folio_lruvec_relock_irqsave(), mem_cgroup_uncharge(), unlock_page_lruvec_irqrestore(), folio_get(), folios_put(), encoded_page_ptr(), folio_end_writeback() (+29 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (19): clear_shadow_from_swap_cache(), add_to_avail_list(), arch_max_swapfile_size(), discard_swap(), _enable_swap_info(), enable_swap_info(), find_first_swap(), find_next_to_unuse() (+11 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (22): cpu_performance_restore(), cpu_performance_save(), csi_icache_invalid(), __DSB(), flush_dcache_all(), flush_l2cache(), __get_MIE(), __ICACHE_IALL() (+14 more)

### Community 61 - "Community 61"
Cohesion: 0.08
Nodes (31): pmd_trans_huge(), pte_pfn(), is_cow_mapping(), pfn_folio(), pfn_valid(), pgdat_end_pfn(), follow_phys(), generic_access_phys() (+23 more)

### Community 62 - "Community 62"
Cohesion: 0.13
Nodes (33): vmf_error(), filemap_lock_folio(), page_dup_file_rmap(), alloc_hugetlb_folio(), copy_hugetlb_page_range(), dequeue_hugetlb_folio_vma(), hugetlb_add_to_page_cache(), hugetlb_fault() (+25 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (29): dma_buf_for_each(), dma_buf_get_parent(), dma_buf_collect_holders(), dma_buf_free_holders(), dma_buf_snapshot_alloc(), dma_buf_snapshot_put(), dmabuf_format_file_flags(), dmabuf_heap_stats_build() (+21 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (38): mem_cgroup_reclaim_cookie, generation, pgdat, managed_zone(), pg_data_t, populated_zone(), zone_cma_pages(), kcompactd_node_suitable() (+30 more)

### Community 65 - "Community 65"
Cohesion: 0.12
Nodes (24): pgprot_noncached(), pgprot_writecombine(), carveout_heap_attach(), flush_cache_continue(), flush_cache_destroy_continue(), flush_cache_destroy_pages(), flush_cache_init_continue(), flush_cache_init_pages() (+16 more)

### Community 66 - "Community 66"
Cohesion: 0.07
Nodes (12): BufferAllocator::Alloc(), BufferAllocator::CpuSyncEnd(), BufferAllocator::CpuSyncStart(), BufferAllocator::CreateSubfds(), BufferAllocator::DmabufAlloc(), BufferAllocator::DmabufSetName(), BufferAllocator::DoSync(), BufferAllocator::GetDmabufHeapList() (+4 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (28): mem_cgroup_swapin_uncharge_swap(), swp_entry_t, add_swap_count_continuation(), add_swap_extent(), folio_alloc_swap(), get_nr_swap_pages(), get_swap_device(), lru_cache_enable() (+20 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (22): mapping_unevictable(), lru_cache_disabled(), folio_evictable(), munlock_vma_folio(), apply_mlockall_flags(), can_do_mlock(), count_mm_mlocked_page_nr(), do_mlock() (+14 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (21): dma_buf_export(), dma_buf_getfile(), dma_heap_get_drvdata(), dma_heap_get_name(), carveout_heap_allocate(), carveout_heap_backing_alloc(), carveout_heap_backing_put(), carveout_heap_backing_release() (+13 more)

### Community 70 - "Community 70"
Cohesion: 0.19
Nodes (33): mas_is_active(), mas_is_none(), mas_is_paused(), mas_reset(), mas_dead_node(), mas_destroy(), mas_dump(), mas_empty_area() (+25 more)

### Community 71 - "Community 71"
Cohesion: 0.10
Nodes (21): reserve_crashkernel(), reserve_crashkernel_low(), of_flat_dt_is_compatible(), early_init_dt_alloc_reserved_memory_arch(), fdt_init_reserved_mem(), __find_rmem(), of_reserved_mem_device_init_by_idx(), of_reserved_mem_device_init_by_name() (+13 more)

### Community 72 - "Community 72"
Cohesion: 0.10
Nodes (21): page_cache_sync_readahead(), readahead_count(), readahead_gfp_mask(), readahead_index(), readahead_pos(), do_sync_mmap_readahead(), page_cache_next_miss(), page_cache_prev_miss() (+13 more)

### Community 73 - "Community 73"
Cohesion: 0.10
Nodes (14): disableClock(), enableClock(), getDualBusConfig(), getRegulatorVoltage(), setDualBusConfig(), setRegulatorVoltage(), vendor_adjust_param(), vendor_get_cpuphysical() (+6 more)

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (26): page_size(), vma_is_anon_shmem(), anon_vma_name(), anon_vma_name_free(), can_do_file_pageout(), can_madv_lru_vma(), do_madvise(), madvise_behavior_valid() (+18 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (28): free_object_rcu(), mem_pool_free(), ptlock_free(), kmem_cache_free(), adjust_va_to_fit_type(), __alloc_vmap_area(), augment_tree_propagate_from(), classify_va_fit_type() (+20 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (33): allowed_mems_nr(), clear_vma_resv_huge_pages(), get_vma_private_data(), hugepage_new_subpool(), hugepage_put_subpool(), hugepage_subpool_get_pages(), hugepage_subpool_put_pages(), hugetlb_acct_memory() (+25 more)

### Community 77 - "Community 77"
Cohesion: 0.14
Nodes (31): ma_free_rcu(), mas_free(), mas_mat_destroy(), mas_replace_node(), mas_topiary_node(), mas_topiary_replace(), mas_wmb_replace(), mat_add() (+23 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (20): main(), __initcall(), main(), resume_init(), init_system(), itcs_core_disable(), itcs_core_enable(), itcs_get_percpu_data() (+12 more)

### Community 79 - "Community 79"
Cohesion: 0.14
Nodes (29): vma_iter_bulk_store(), mas_alloc_nodes(), mas_alloc_req(), mas_allocated(), mas_awalk(), mas_expected_entries(), mas_insert(), mas_is_err() (+21 more)

### Community 80 - "Community 80"
Cohesion: 0.13
Nodes (28): adjust_pool_surplus(), alloc_buddy_hugetlb_folio(), alloc_buddy_hugetlb_folio_with_mpol(), alloc_fresh_hugetlb_folio(), alloc_gigantic_folio(), alloc_hugetlb_folio_nodemask(), alloc_hugetlb_folio_vma(), alloc_migrate_hugetlb_folio() (+20 more)

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (5): fw_platform_init(), fw_platform_lookup_special(), generic_cold_boot_allowed(), generic_tlb_num_entries(), generic_tlbr_flush_limit()

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (20): mapping_empty(), mapping_set_no_writeback_tags(), add_to_swap(), __delete_from_swap_cache(), delete_from_swap_cache(), exit_swap_address_space(), free_page_and_swap_cache(), init_swap_address_space() (+12 more)

### Community 83 - "Community 83"
Cohesion: 0.09
Nodes (17): memblock_alloc_raw(), arch_vmap_p4d_supported(), arch_vmap_pgprot_tagged(), arch_vmap_pmd_supported(), arch_vmap_pte_range_map_size(), arch_vmap_pte_supported_shift(), arch_vmap_pud_supported(), is_vm_area_hugepages() (+9 more)

### Community 84 - "Community 84"
Cohesion: 0.09
Nodes (26): find_exact_vma(), folio_estimated_sharers(), folio_mapcount(), get_user_page_vma_remote(), page_mapcount(), put_devmap_managed_page(), put_devmap_managed_page_refs(), sync_mm_rss() (+18 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (28): folio_nid(), folio_change_private(), add_hugetlb_folio(), alloc_and_dissolve_hugetlb_folio(), __clear_hugetlb_destructor(), demote_free_hugetlb_folio(), __destroy_compound_gigantic_folio(), destroy_compound_gigantic_folio() (+20 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (28): compact_control, alloc_contig, alloc_flags, contended, direct_compaction, fast_search_fail, fast_start_pfn, finish_pageblock (+20 more)

### Community 87 - "Community 87"
Cohesion: 0.11
Nodes (19): misc_mem_init(), zone_sizes_init(), early_memtest(), memblock_get_region_node(), memblock_is_driver_managed(), memblock_is_hotpluggable(), memblock_is_mirror(), memblock_is_nomap() (+11 more)

### Community 88 - "Community 88"
Cohesion: 0.15
Nodes (23): alloc_page_vma(), alloc_pages(), alloc_pages_bulk_array(), alloc_pages_bulk_array_node(), alloc_pages_bulk_list(), __alloc_pages_node(), alloc_pages_node(), folio_alloc() (+15 more)

### Community 89 - "Community 89"
Cohesion: 0.11
Nodes (18): __bdi_set_max_ratio(), bdi_set_max_ratio(), bdi_set_max_ratio_no_scale(), do_writepages(), node_dirty_limit(), node_dirty_ok(), node_dirtyable_memory(), noop_dirty_folio() (+10 more)

### Community 90 - "Community 90"
Cohesion: 0.16
Nodes (23): clear_region(), find_next_subset_region(), find_region(), is_region_before(), is_region_compatible(), is_region_subset(), is_region_valid(), sanitize_domain() (+15 more)

### Community 91 - "Community 91"
Cohesion: 0.11
Nodes (13): dma_buf_fd(), dma_buf_put(), dma_heap_buffer_alloc(), dma_heap_buffer_alloc_internal(), dma_heap_buffer_free(), dma_heap_bufferfd_alloc(), dma_heap_devnode(), dma_heap_ioctl() (+5 more)

### Community 92 - "Community 92"
Cohesion: 0.12
Nodes (16): cma_heap_dma_buf_release(), cma_activate_area(), cma_alloc(), cma_bitmap_aligned_mask(), cma_bitmap_aligned_offset(), cma_bitmap_maxno(), cma_bitmap_pages_to_bits(), cma_clear_bitmap() (+8 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (26): mas_init(), get_gate_vma(), is_nommu_shared_mapping(), vm_flags_t, vma_iter_init(), vm_flags_init(), __vm_flags_mod(), vm_flags_mod() (+18 more)

### Community 94 - "Community 94"
Cohesion: 0.14
Nodes (25): ma_is_leaf(), ma_set_meta(), mab_mas_cp(), mas_bulk_rebalance(), mas_commit_b_node(), mas_extend_spanning_null(), mas_is_span_wr(), mas_leaf_set_meta() (+17 more)

### Community 95 - "Community 95"
Cohesion: 0.17
Nodes (21): memblock_alloc(), memblock_alloc_from(), memblock_alloc_low(), memblock_alloc_node(), initcall_blacklist(), print_unknown_bootoptions(), setup_command_line(), kmemleak_ignore_phys() (+13 more)

### Community 96 - "Community 96"
Cohesion: 0.08
Nodes (22): pglist_data, flags, kswapd, kswapd_failures, kswapd_highest_zoneidx, kswapd_order, kswapd_wait, __lruvec (+14 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (23): __alloc_percpu(), slab_unmergeable(), __add_partial(), alloc_kmem_cache_cpus(), cache_kset(), create_unique_id(), debugfs_slab_add(), early_kmem_cache_node_alloc() (+15 more)

### Community 98 - "Community 98"
Cohesion: 0.09
Nodes (22): lru_gen_folio, avg_refaulted, avg_total, enabled, evicted, folios, max_seq, min_seq (+14 more)

### Community 99 - "Community 99"
Cohesion: 0.09
Nodes (23): zone, contiguous, flags, free_area, initialized, lock, lowmem_reserve, managed_pages (+15 more)

### Community 100 - "Community 100"
Cohesion: 0.21
Nodes (17): ioremap_page_range(), set_vm_area_page_order(), __vmalloc_area_node(), vmap_p4d_range(), vmap_pages_p4d_range(), vmap_pages_pmd_range(), vmap_pages_pud_range(), vmap_pages_range() (+9 more)

### Community 101 - "Community 101"
Cohesion: 0.13
Nodes (10): dma_mem_set_zeros(), dma_proxy_cdev_exit(), dma_proxy_cdev_init(), dma_proxy_check_carveout(), dma_proxy_create_channel(), dma_proxy_ioctl(), dma_proxy_probe(), dma_proxy_remove() (+2 more)

### Community 102 - "Community 102"
Cohesion: 0.14
Nodes (11): pageattr_p4d_entry(), pageattr_pgd_entry(), pageattr_pmd_entry(), pageattr_pte_entry(), __set_memory(), set_memory_nx(), set_memory_ro(), set_memory_rw() (+3 more)

### Community 103 - "Community 103"
Cohesion: 0.14
Nodes (20): arch_make_folio_accessible(), folio_next(), folio_nr_pages(), mapping_exiting(), mapping_shrinkable(), delete_from_page_cache_batch(), filemap_free_folio(), __filemap_remove_folio() (+12 more)

### Community 104 - "Community 104"
Cohesion: 0.18
Nodes (19): kmem_cache_alloc_node(), addr_to_vb_idx(), addr_to_vb_xa(), aligned_vread_iter(), alloc_vmap_area(), find_vmap_area_exceed_addr(), free_vmap_block(), get_vm_area() (+11 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (5): do_bootsap(), sap_core_enable(), apply_env_override(), apply_memory_overrides(), do_dtenvapply()

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (20): dma_buf_create_subfds(), dma_buf_release(), dma_buf_set_name(), carveout_heap_detach(), vma_numab_state_free(), hugetlb_vma_lock_release(), mem_cgroup_oom_unregister_event(), memcg_event_remove() (+12 more)

### Community 107 - "Community 107"
Cohesion: 0.18
Nodes (19): put_swap_device(), add_swap_count_continuation(), folio_swapped(), __folio_throttle_swaprate(), free_swap_and_cache(), get_swap_device(), lock_cluster_or_swap_info(), swap_count() (+11 more)

### Community 108 - "Community 108"
Cohesion: 0.19
Nodes (20): alloc_cluster(), cluster_clear_huge(), cluster_is_null(), cluster_list_add_tail(), cluster_list_del_first(), cluster_list_empty(), cluster_list_first(), cluster_next() (+12 more)

### Community 109 - "Community 109"
Cohesion: 0.18
Nodes (12): arch_dma_cache_inv(), arch_dma_cache_wback(), arch_dma_cache_wback_inv(), arch_setup_dma_ops(), arch_sync_dma_clean_before_fromdevice(), arch_sync_dma_cpu_needs_post_dma_flush(), arch_sync_dma_for_cpu(), arch_sync_dma_for_device() (+4 more)

### Community 110 - "Community 110"
Cohesion: 0.12
Nodes (3): pmic_set_voltage(), spl_power_set(), board_get_usable_ram_top()

### Community 111 - "Community 111"
Cohesion: 0.19
Nodes (12): add_fd_cache(), find_fd_cache(), find_phys_cache(), get_phys_addr_from_fd(), read_lock(), remove_fd_cache(), taco_sys_exit(), taco_sys_handle2_phys_addr() (+4 more)

### Community 112 - "Community 112"
Cohesion: 0.18
Nodes (8): hang(), itcs_switch_mode(), announce_and_cleanup(), board_quiesce_devices(), boot_jump_linux(), boot_prep_linux(), do_bootm_linux(), do_bootm_vxworks()

### Community 113 - "Community 113"
Cohesion: 0.16
Nodes (15): alloc_largest_available(), system_heap_allocate(), system_heap_dma_buf_release(), compound_order(), folio_put_testzero(), page_shift(), pagetable_free(), put_page_testzero() (+7 more)

### Community 114 - "Community 114"
Cohesion: 0.12
Nodes (16): deferred_split, split_queue, split_queue_len, split_queue_lock, lru_gen_memcg, fifo, lock, nr_memcgs (+8 more)

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (15): arch_call_rest_init(), arch_post_acpi_subsys_init(), initcall_debug_enable(), parse_early_options(), parse_early_param(), pgtable_cache_init(), poking_init(), rest_init() (+7 more)

### Community 116 - "Community 116"
Cohesion: 0.20
Nodes (10): fdt_aplic_fixup(), fdt_cpu_fixup(), fdt_domain_based_fixup_one(), fdt_fixup_node(), fdt_fixups(), fdt_imsic_fixup(), fdt_plic_fixup(), fdt_reserved_memory_fixup() (+2 more)

### Community 117 - "Community 117"
Cohesion: 0.21
Nodes (16): folio_get_private(), attach_page_private(), detach_page_private(), folio_attach_private(), folio_detach_private(), __buffer_migrate_folio(), buffer_migrate_folio(), buffer_migrate_folio_norefs() (+8 more)

### Community 118 - "Community 118"
Cohesion: 0.16
Nodes (5): free_memcg_path_bufs(), get_memcg_path_buf(), get_mm_memcg_path(), trace_mmap_lock_reg(), trace_mmap_lock_unreg()

### Community 119 - "Community 119"
Cohesion: 0.23
Nodes (11): get_fd_from_phys_addr(), taco_sys_cache_flush(), taco_sys_cache_invalidate(), taco_sys_get_mmz_size(), taco_sys_handle2_meta_addr(), taco_sys_inquire_user_cnt(), taco_sys_meta_addr_2handle(), taco_sys_mmap_cache() (+3 more)

### Community 120 - "Community 120"
Cohesion: 0.21
Nodes (12): mem_cgroup_id, id, ref, trylock_page(), get_mctgt_type(), get_mctgt_type_thp(), mc_handle_file_pte(), mc_handle_present_pte() (+4 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (15): folio_is_pfmemalloc(), slab_set_pfmemalloc(), alloc_slab_page(), allocate_slab(), fixup_red_left(), get_track(), init_tracking(), __kmem_obj_info() (+7 more)

### Community 122 - "Community 122"
Cohesion: 0.16
Nodes (13): page_index(), unmap_mapping_pages(), folio_file_mapping(), page_file_mapping(), page_swap_entry(), discard_swap_cluster(), next_se(), offset_to_swap_extent() (+5 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (15): vm_fault_reason, VM_FAULT_COMPLETED, VM_FAULT_DONE_COW, VM_FAULT_FALLBACK, VM_FAULT_HINDEX_MASK, VM_FAULT_HWPOISON, VM_FAULT_HWPOISON_LARGE, VM_FAULT_LOCKED (+7 more)

### Community 124 - "Community 124"
Cohesion: 0.17
Nodes (15): balance_dirty_pages(), balance_dirty_pages_ratelimited(), balance_dirty_pages_ratelimited_flags(), dirty_poll_interval(), domain_dirty_limits(), mdtc_calc_avail(), mdtc_gdtc(), mdtc_valid() (+7 more)

### Community 125 - "Community 125"
Cohesion: 0.20
Nodes (8): activate_mm(), check_update_reserved_context(), __flush_context(), flush_icache_deferred(), __new_context(), set_mm(), set_mm_noasid(), switch_mm()

### Community 126 - "Community 126"
Cohesion: 0.25
Nodes (7): access_error(), bad_area(), bad_area_nosemaphore(), die_kernel_fault(), handle_page_fault(), mm_fault_error(), no_context()

### Community 127 - "Community 127"
Cohesion: 0.14
Nodes (14): fault_flag, FAULT_FLAG_ALLOW_RETRY, FAULT_FLAG_INSTRUCTION, FAULT_FLAG_INTERRUPTIBLE, FAULT_FLAG_KILLABLE, FAULT_FLAG_MKWRITE, FAULT_FLAG_ORIG_PTE_VALID, FAULT_FLAG_REMOTE (+6 more)

### Community 128 - "Community 128"
Cohesion: 0.21
Nodes (13): bdi_check_pages_limit(), bdi_get_bytes(), bdi_get_max_bytes(), bdi_get_min_bytes(), bdi_ratio_from_pages(), bdi_set_max_bytes(), bdi_set_min_bytes(), __bdi_set_min_ratio() (+5 more)

### Community 129 - "Community 129"
Cohesion: 0.18
Nodes (3): linear_mapping_va_to_pa(), __phys_addr_symbol(), __virt_to_phys()

### Community 130 - "Community 130"
Cohesion: 0.29
Nodes (13): vm_end_gap(), vm_start_gap(), mas_next(), mas_prev(), mt_next(), mt_prev(), find_mergeable_anon_vma(), find_vma_prev() (+5 more)

### Community 131 - "Community 131"
Cohesion: 0.15
Nodes (13): zone_stat_item, NR_BOUNCE, NR_FREE_CMA_PAGES, NR_FREE_PAGES, NR_MLOCK, NR_VM_ZONE_STAT_ITEMS, NR_ZONE_ACTIVE_ANON, NR_ZONE_ACTIVE_FILE (+5 more)

### Community 132 - "Community 132"
Cohesion: 0.17
Nodes (10): __p4d_alloc(), unmap_mapping_folio(), unmap_mapping_pages(), unmap_mapping_range(), unmap_mapping_range_tree(), unmap_mapping_range_vma(), unmap_page_range(), unmap_single_vma() (+2 more)

### Community 133 - "Community 133"
Cohesion: 0.23
Nodes (12): add_swap_extent(), cluster_count(), cluster_set_count(), cluster_set_flag(), dec_cluster_info_page(), destroy_swap_extents(), __free_cluster(), free_cluster() (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.21
Nodes (11): arch_hugetlb_valid_size(), default_hugepagesz_setup(), demote_size_store(), free_hpage_workfn(), hugepages_clear_pages_in_node(), hugepages_setup(), hugepagesz_setup(), hugetlb_add_hstate() (+3 more)

### Community 135 - "Community 135"
Cohesion: 0.23
Nodes (6): dump_addr(), dump_prot(), note_page(), note_prot_wx(), ptdump_show(), ptdump_walk()

### Community 136 - "Community 136"
Cohesion: 0.41
Nodes (9): check_lp_status(), lp_aref_enable(), lpddr4_enter_self_refresh(), lpddr4_enter_srpd(), lpddr4_exit_srpd(), read_register(), srefresh_exit_no_refresh(), wait_for_lp_status_change() (+1 more)

### Community 137 - "Community 137"
Cohesion: 0.20
Nodes (8): taco_ioctl_mmzfree_by_pid(), taco_sys_create_pool(), taco_sys_destroy_pool(), taco_sys_get_block_size(), taco_sys_get_config(), taco_sys_init(), taco_sys_release_blocks_by_pid(), taco_sys_set_config()

### Community 138 - "Community 138"
Cohesion: 0.27
Nodes (10): mt_clear_in_rcu(), mt_external_lock(), mt_in_rcu(), mt_init(), mt_init_flags(), mt_set_in_rcu(), mas_wr_append(), mas_wr_modify() (+2 more)

### Community 139 - "Community 139"
Cohesion: 0.17
Nodes (11): vm_area_struct, anon_vma, anon_vma_chain, shared, vm_file, vm_mm, vm_ops, vm_page_prot (+3 more)

### Community 140 - "Community 140"
Cohesion: 0.20
Nodes (12): add_reservation_in_range(), allocate_file_region_entries(), copy_hugetlb_cgroup_uncharge_info(), region_abort(), region_add(), region_chg(), region_del(), resv_map_release() (+4 more)

### Community 142 - "Community 142"
Cohesion: 0.33
Nodes (11): boot(), clk_src_sel(), mpu0_phy_swizzle(), mpu_freq_div(), mpu_readl(), mpu_writel(), read_apbmux_reg(), training_init() (+3 more)

### Community 143 - "Community 143"
Cohesion: 0.24
Nodes (4): dma_proxy_acquire(), dma_proxy_manager_cleanup(), dma_proxy_manager_init(), dma_proxy_release()

### Community 144 - "Community 144"
Cohesion: 0.18
Nodes (11): mem_cgroup_per_node, iter, lru_zone_size, lruvec, lruvec_stats, lruvec_stats_percpu, memcg, on_tree (+3 more)

### Community 145 - "Community 145"
Cohesion: 0.27
Nodes (9): accept_memory(), range_contains_unaccepted_memory(), deferred_free_range(), accept_page(), __free_pages_core(), __free_unaccepted(), page_contains_unaccepted(), try_to_accept_memory_one() (+1 more)

### Community 146 - "Community 146"
Cohesion: 0.27
Nodes (10): fault_flag_allow_retry_first(), release_fault_lock(), folio_lock_killable(), lock_page(), __folio_lock(), __folio_lock_killable(), __folio_lock_or_retry(), lock_folio_maybe_drop_mmap() (+2 more)

### Community 147 - "Community 147"
Cohesion: 0.20
Nodes (10): vm_region, vm_end, vm_file, vm_flags, vm_icache_flushed, vm_pgoff, vm_rb, vm_start (+2 more)

### Community 148 - "Community 148"
Cohesion: 0.29
Nodes (10): dirty_freerun_ceiling(), domain_update_dirty_limit(), dtc_dom(), hard_dirty_limit(), pos_ratio_polynom(), update_dirty_limit(), wb_position_ratio(), __wb_update_bandwidth() (+2 more)

### Community 150 - "Community 150"
Cohesion: 0.31
Nodes (5): generic_ioremap_prot(), generic_iounmap(), ioremap_prot(), iounmap(), __get_vm_area_caller()

### Community 151 - "Community 151"
Cohesion: 0.22
Nodes (9): memcg_stat_item, MEMCG_KMEM, MEMCG_NR_STAT, MEMCG_PERCPU_B, MEMCG_SOCK, MEMCG_SWAP, MEMCG_VMALLOC, MEMCG_ZSWAP_B (+1 more)

### Community 152 - "Community 152"
Cohesion: 0.22
Nodes (8): page, flags, _refcount, ptdesc, __page_flags, __page_mapping, __page_type, _refcount

### Community 153 - "Community 153"
Cohesion: 0.22
Nodes (9): lru_gen_mm_walk, batched, can_swap, force_scan, lruvec, max_seq, mm_stats, next_addr (+1 more)

### Community 154 - "Community 154"
Cohesion: 0.22
Nodes (9): mapping_flags, AS_EIO, AS_ENOSPC, AS_EXITING, AS_LARGE_FOLIO_SUPPORT, AS_MM_ALL_LOCKS, AS_NO_WRITEBACK_TAGS, AS_RELEASE_ALWAYS (+1 more)

### Community 155 - "Community 155"
Cohesion: 0.28
Nodes (9): mem_cgroup_swap_full(), vm_swap_full(), __del_from_avail_list(), del_from_avail_list(), get_swap_pages(), scan_swap_map_slots(), set_cluster_next(), swap_offset_available_and_locked() (+1 more)

### Community 156 - "Community 156"
Cohesion: 0.22
Nodes (9): vma_prepare, adj_next, anon_vma, file, insert, mapping, remove, remove2 (+1 more)

### Community 158 - "Community 158"
Cohesion: 0.25
Nodes (8): numa_stat_item, NR_VM_NUMA_EVENT_ITEMS, NUMA_FOREIGN, NUMA_HIT, NUMA_INTERLEAVE_HIT, NUMA_LOCAL, NUMA_MISS, NUMA_OTHER

### Community 159 - "Community 159"
Cohesion: 0.29
Nodes (7): dirty_background_bytes_handler(), dirty_background_ratio_handler(), dirty_bytes_handler(), dirty_ratio_handler(), dirty_writeback_centisecs_handler(), page_writeback_cpu_online(), writeback_set_ratelimit()

### Community 160 - "Community 160"
Cohesion: 0.25
Nodes (5): unuse_mm(), unuse_p4d_range(), unuse_pmd_range(), unuse_pud_range(), unuse_vma()

### Community 161 - "Community 161"
Cohesion: 0.29
Nodes (7): lru_list, LRU_ACTIVE_ANON, LRU_ACTIVE_FILE, LRU_INACTIVE_ANON, LRU_INACTIVE_FILE, LRU_UNEVICTABLE, NR_LRU_LISTS

### Community 162 - "Community 162"
Cohesion: 0.29
Nodes (7): migratetype, MIGRATE_HIGHATOMIC, MIGRATE_MOVABLE, MIGRATE_PCPTYPES, MIGRATE_RECLAIMABLE, MIGRATE_TYPES, MIGRATE_UNMOVABLE

### Community 163 - "Community 163"
Cohesion: 0.33
Nodes (5): cluster_is_free(), cluster_list_init(), cluster_set_null(), cpu(), scan_swap_map_ssd_cluster_conflict()

### Community 164 - "Community 164"
Cohesion: 0.33
Nodes (5): memcg_cgwb_frn, at, bdi_id, done, memcg_id

### Community 165 - "Community 165"
Cohesion: 0.33
Nodes (6): lru_gen_mm_state, filters, head, seq, stats, tail

### Community 166 - "Community 166"
Cohesion: 0.33
Nodes (6): memory_failure_stats, delayed, failed, ignored, recovered, total

### Community 167 - "Community 167"
Cohesion: 0.33
Nodes (6): vmscan_throttle_state, NR_VMSCAN_THROTTLE, VMSCAN_THROTTLE_CONGESTED, VMSCAN_THROTTLE_ISOLATED, VMSCAN_THROTTLE_NOPROGRESS, VMSCAN_THROTTLE_WRITEBACK

### Community 168 - "Community 168"
Cohesion: 0.33
Nodes (6): zone_watermarks, NR_WMARK, WMARK_HIGH, WMARK_LOW, WMARK_MIN, WMARK_PROMO

### Community 169 - "Community 169"
Cohesion: 0.40
Nodes (4): folio_trylock_flag(), migration_entry_wait_on_locked(), migration_entry_wait(), pmd_migration_entry_wait()

### Community 170 - "Community 170"
Cohesion: 0.50
Nodes (4): dmabuf_alloc(), log_fd_cache_alloc(), taco_sys_get_block(), taco_sys_mmz_alloc()

### Community 171 - "Community 171"
Cohesion: 0.40
Nodes (4): wait_page_queue, bit_nr, folio, wait

### Community 172 - "Community 172"
Cohesion: 0.40
Nodes (5): __set_page_dirty(), filemap_dirty_folio(), folio_account_dirtied(), __folio_mark_dirty(), folio_redirty_for_writepage()

### Community 173 - "Community 173"
Cohesion: 0.50
Nodes (4): get_swap_page_of_type(), swap_next(), swap_start(), swap_type_to_swap_info()

### Community 174 - "Community 174"
Cohesion: 0.50
Nodes (4): zone_type, __MAX_NR_ZONES, ZONE_MOVABLE, ZONE_NORMAL

### Community 175 - "Community 175"
Cohesion: 0.50
Nodes (3): pagecache_init(), page_writeback_init(), wb_domain_init()

## Knowledge Gaps
- **441 isolated node(s):** `MEMCG_SWAP`, `MEMCG_SOCK`, `MEMCG_PERCPU_B`, `MEMCG_VMALLOC`, `MEMCG_KMEM` (+436 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1340 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.
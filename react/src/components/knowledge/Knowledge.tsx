import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Card, CardContent, CardHeader } from '../ui/card'
import { Switch } from '../ui/switch'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import { ScrollArea } from '../ui/scroll-area'
import { Search, ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import {
  getKnowledgeList,
  saveEnabledKnowledgeDataToSettings,
  type KnowledgeBase,
  type KnowledgeListParams,
  getKnowledgeById,
} from '@/api/knowledge'

// 获取本地设置的API
async function getSettings(): Promise<{
  enabled_knowledge_data?: KnowledgeBase[]
}> {
  try {
    const response = await fetch('/api/settings')
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error('Failed to get settings:', error)
    return {}
  }
}

export default function Knowledge() {
  const { t } = useTranslation()
  const [knowledgeList, setKnowledgeList] = useState<KnowledgeBase[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [enabledKnowledge, setEnabledKnowledge] = useState<Set<string>>(
    new Set()
  )

  // 详情弹窗状态
  const [selectedKnowledge, setSelectedKnowledge] =
    useState<KnowledgeBase | null>(null)
  const [showDetailDialog, setShowDetailDialog] = useState(false)

  const pageSize = 12

  // Load enabled knowledge from settings
  useEffect(() => {
    const loadEnabledKnowledge = async () => {
      try {
        const settings = await getSettings()
        const enabledData = settings.enabled_knowledge_data || []
        const enabledIds = enabledData.map((kb) => kb.id)
        setEnabledKnowledge(new Set(enabledIds))
      } catch (error) {
        console.error('Failed to load enabled knowledge from settings:', error)
      }
    }

    loadEnabledKnowledge()
  }, [])

  // Fetch knowledge list
  const fetchKnowledgeList = async (params: KnowledgeListParams = {}) => {
    try {
      setLoading(true)
      const response = await getKnowledgeList({
        page_size: pageSize,
        page: currentPage,
        search: searchTerm.trim() || undefined,
        ...params,
      })

      setKnowledgeList(response.data.list)
      setTotalPages(response.data.pagination.total_pages)
    } catch (error) {
      console.error('Failed to fetch knowledge list:', error)
      toast.error('获取知识库列表失败')
      setKnowledgeList([])
    } finally {
      setLoading(false)
    }
  }

  // Initial load
  useEffect(() => {
    fetchKnowledgeList({ page: currentPage })
  }, [currentPage])

  // Search handler
  const handleSearch = () => {
    setCurrentPage(1)
    fetchKnowledgeList({ page: 1, search: searchTerm })
  }

  // Enter key search
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  // Toggle knowledge enable/disable
  const toggleKnowledge = async (knowledgeId: string, enabled: boolean) => {
    const newEnabled = new Set(enabledKnowledge)
    if (enabled) {
      newEnabled.add(knowledgeId)
    } else {
      newEnabled.delete(knowledgeId)
    }

    // Update local state immediately for UI responsiveness
    setEnabledKnowledge(newEnabled)

    // Get full knowledge data for enabled items and save to settings
    try {
      const enabledKnowledgeData: KnowledgeBase[] = []

      for (const id of newEnabled) {
        // Find in current list first
        let kb = knowledgeList.find((k) => k.id === id)

        // If not found or missing content, fetch full data
        if (!kb || !kb.content) {
          try {
            console.log(`Fetching full data for knowledge: ${id}`)
            kb = (await getKnowledgeById(id)) || undefined
          } catch (error) {
            console.error(`Failed to fetch knowledge ${id}:`, error)
            // Use partial data if available
            kb = knowledgeList.find((k) => k.id === id)
          }
        }

        if (kb) {
          enabledKnowledgeData.push(kb)
        }
      }

      // Save complete data to settings
      await saveEnabledKnowledgeDataToSettings(enabledKnowledgeData)
      console.log(
        `Saved ${enabledKnowledgeData.length} enabled knowledge items to settings`
      )
      toast.success('知识库设置已保存')
    } catch (error) {
      console.error('Failed to save knowledge data to settings:', error)
      toast.error('保存知识库设置失败')
      // Revert UI state on error
      const revertedEnabled = new Set(enabledKnowledge)
      if (enabled) {
        revertedEnabled.delete(knowledgeId)
      } else {
        revertedEnabled.add(knowledgeId)
      }
      setEnabledKnowledge(revertedEnabled)
    }
  }

  // Show knowledge detail
  const showKnowledgeDetail = (knowledge: KnowledgeBase) => {
    setSelectedKnowledge(knowledge)
    setShowDetailDialog(true)
  }

  // Close detail dialog
  const closeDetailDialog = () => {
    setShowDetailDialog(false)
    setSelectedKnowledge(null)
  }

  // Pagination handlers
  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <div className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">
          Knowledge Base
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Manage and browse your knowledge assets.
        </p>
      </header>

      {/* Search Bar */}
      {/* <div className="flex gap-2 mb-4 max-w-md">
          <Input
            placeholder="搜索知识库..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <Button onClick={handleSearch} size="icon" variant="outline">
            <Search className="h-4 w-4" />
          </Button>
        </div> */}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8 text-muted-foreground">
          Loading...
        </div>
      )}

      {/* Empty State */}
      {!loading && knowledgeList.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          {searchTerm ? 'No matching knowledge found' : 'No knowledge bases available'}
        </div>
      )}

      {/* Knowledge Grid */}
      {!loading && knowledgeList.length > 0 && (
        <>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6"
          >
            {knowledgeList.map((knowledge) => {
              const isEnabled = enabledKnowledge.has(knowledge.id)
              return (
                <Card
                  key={knowledge.id}
                  className="relative cursor-pointer hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
                >
                  {/* Cover Image */}
                  {knowledge.cover && (
                    <div
                      className="w-full h-36 bg-cover bg-center"
                      style={{ backgroundImage: `url(${knowledge.cover})` }}
                      onClick={() => showKnowledgeDetail(knowledge)}
                    />
                  )}

                  <CardHeader className={knowledge.cover ? 'p-4' : 'p-4'}>
                    <div className="flex items-start justify-between">
                      <h3
                        className="text-lg font-semibold truncate flex-1 mr-2 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                        onClick={() => showKnowledgeDetail(knowledge)}
                      >
                        {knowledge.name}
                      </h3>
                      <Switch
                        checked={isEnabled}
                        onCheckedChange={(checked) =>
                          toggleKnowledge(knowledge.id, checked)
                        }
                        className="flex-shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  </CardHeader>
                  <CardContent
                    className="p-4 pt-0"
                    onClick={() => showKnowledgeDetail(knowledge)}
                  >
                    {knowledge.description && (
                      <p className="text-sm text-muted-foreground h-12 overflow-hidden text-ellipsis">
                        {knowledge.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
                      <span>{knowledge.is_public ? 'Public' : 'Private'}</span>
                      <div className="flex items-center gap-2">
                        <span className={cn('font-semibold', isEnabled ? 'text-green-500' : 'text-gray-500')}>
                          {isEnabled ? 'Enabled' : 'Disabled'}
                        </span>
                        <Eye className="h-3 w-3 opacity-60" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pb-4">
              <Button
                variant="outline"
                size="sm"
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>

              <span className="text-sm text-muted-foreground px-2">
                Page {currentPage} of {totalPages}
              </span>

              <Button
                variant="outline"
                size="sm"
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          )}
        </>
      )}

      {/* Knowledge Base Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span>{selectedKnowledge?.name}</span>
              <span className="text-sm font-normal text-muted-foreground">
                ({selectedKnowledge?.is_public ? 'Public' : 'Private'})
              </span>
            </DialogTitle>
          </DialogHeader>

          {selectedKnowledge && (
            <div className="flex-1 space-y-4 overflow-y-auto p-1">
              {/* Cover Image in Dialog */}
              {selectedKnowledge.cover && (
                <div className="w-full h-48 rounded-lg overflow-hidden">
                  <img
                    src={selectedKnowledge.cover}
                    alt={selectedKnowledge.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Hide image if it fails to load
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>
              )}

              {/* Metadata */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-muted-foreground">
                    Created:
                  </span>
                  <span>
                    {selectedKnowledge.created_at && new Date(selectedKnowledge.created_at).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-muted-foreground">
                    Last Updated:
                  </span>
                  <span>
                    {selectedKnowledge.updated_at && new Date(selectedKnowledge.updated_at).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Description */}
              {selectedKnowledge.description && (
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedKnowledge.description}
                  </p>
                </div>
              )}

              {/* Content */}
              {selectedKnowledge.content && (
                <div className="flex-1">
                  <h4 className="font-medium mb-2">Content</h4>
                  <ScrollArea className="h-[400px] w-full rounded-md border p-4">
                    <pre className="text-sm whitespace-pre-wrap break-words">
                      {selectedKnowledge.content}
                    </pre>
                  </ScrollArea>
                </div>
              )}

              {/* If no content */}
              {!selectedKnowledge.content && (
                <div className="flex-1 flex items-center justify-center py-12">
                  <p className="text-muted-foreground">No content available.</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

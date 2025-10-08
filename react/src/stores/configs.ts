import { ModelInfo, ToolInfo } from '@/api/model'
import { LLMConfig, Model } from '@/types/types'
import { create } from 'zustand'

type ConfigsStore = {
  initCanvas: boolean
  setInitCanvas: (initCanvas: boolean) => void

  textModels: Model[]
  setTextModels: (models: Model[]) => void

  selectedTools: ToolInfo[]
  setSelectedTools: (models: ToolInfo[]) => void

  textModel?: Model
  setTextModel: (model?: Model) => void

  showInstallDialog: boolean
  setShowInstallDialog: (show: boolean) => void

  showUpdateDialog: boolean
  setShowUpdateDialog: (show: boolean) => void

  showSettingsDialog: boolean
  setShowSettingsDialog: (show: boolean) => void

  allTools: ToolInfo[]
  setAllTools: (tools: ToolInfo[]) => void

  providers: {
    [key: string]: LLMConfig
  }
  setProviders: (providers: { [key: string]: LLMConfig }) => void

  initialize: (llmModels: Model[], toolList: ToolInfo[]) => void
}

const useConfigsStore = create<ConfigsStore>((set, get) => ({
  initCanvas: false,
  setInitCanvas: (initCanvas) => set({ initCanvas }),

  textModels: [],
  setTextModels: (models) => set({ textModels: models }),

  textModel: undefined,
  setTextModel: (model) => {
    set({ textModel: model })
    if (model) {
      localStorage.setItem('text_model', model.provider + ':' + model.model)
    }
  },

  showInstallDialog: false,
  setShowInstallDialog: (show) => set({ showInstallDialog: show }),

  showUpdateDialog: false,
  setShowUpdateDialog: (show) => set({ showUpdateDialog: show }),

  showSettingsDialog: false,
  setShowSettingsDialog: (show) => set({ showSettingsDialog: show }),

  providers: {},
  setProviders: (providers) => set({ providers }),

  allTools: [],
  setAllTools: (tools) => set({ allTools: tools }),

  selectedTools: [],
  setSelectedTools: (tools) => {
    set({ selectedTools: tools })
    const disabledToolIds = get().allTools.filter(t => !tools.find(t2 => t2.id === t.id)).map(t => t.id)
    localStorage.setItem('disabled_tool_ids', JSON.stringify(disabledToolIds))
  },

  initialize: (llmModels: Model[], toolList: ToolInfo[]) => {
    const { setTextModels, setAllTools, setTextModel, setSelectedTools } = get()

    setTextModels(llmModels || [])
    setAllTools(toolList || [])

    // 设置选择的文本模型
    const textModel = localStorage.getItem('text_model')
    if (
      textModel &&
      llmModels.find((m) => m.provider + ':' + m.model === textModel)
    ) {
      setTextModel(
        llmModels.find((m) => m.provider + ':' + m.model === textModel)
      )
    } else {
      setTextModel(llmModels.find((m) => m.type === 'text'))
    }

    // 设置选中的工具模型
    const disabledToolsJson = localStorage.getItem('disabled_tool_ids')
    let currentSelectedTools: ToolInfo[] = []
    // by default, all tools are selected
    currentSelectedTools = toolList
    if (disabledToolsJson) {
      try {
        const disabledToolIds: string[] = JSON.parse(disabledToolsJson)
        // filter out disabled tools
        currentSelectedTools = toolList.filter(
          (t) => !disabledToolIds.includes(t.id)
        )
      } catch (error) {
        console.error(error)
      }
    }

    setSelectedTools(currentSelectedTools)
  }
}))

export default useConfigsStore

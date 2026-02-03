// 完整的课程内容数据 - 基于大纲文件，支持逐句显示
const courseData = {
    lesson1: {
        title: "Godot 4.4 3D 游戏制作课程介绍",
        pages: [
            {
                title: "PPT制作说明与目录",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "PPT制作说明",
                            content: `
                                <div class="content-block">
                                    <h2>PPT制作说明</h2>
                                    <h3>分页标注规则</h3>
                                    <p>本大纲使用特殊的分页标注系统，帮助PPT制作者确定每部分内容的展示方式：</p>
                                    <ul>
                                        <li><strong>（章节号.页码，一次性）</strong>：表示该部分内容可以在一页中完整展示，不需要分页</li>
                                        <li><strong>（章节号.页码，逐条）</strong>：表示该部分内容需要逐步展示，一条一条地出现</li>
                                        <li><strong>（章节号.页码.子页码，逐条）</strong>：精确控制展示顺序，z表示该页内容的显示顺序</li>
                                    </ul>
                                </div>
                            `
                        },
                        {
                            title: "目录",
                            content: `
                                <div class="content-block">
                                    <h2>目录</h2>
                                    <ol>
                                        <li>Godot引擎介绍</li>
                                        <li>为什么选择Godot 4.4</li>
                                        <li>课程内容概览</li>
                                        <li>上课流程安排</li>
                                        <li>准备工作</li>
                                        <li>试玩环节</li>
                                        <li>开始学习之旅</li>
                                    </ol>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "1. Godot引擎介绍（1.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "什么是Godot？",
                            content: `
                                <div class="content-block">
                                    <h2>1. Godot引擎介绍</h2>
                                    <h3>什么是Godot？</h3>
                                    <ul>
                                        <li><strong>开源免费</strong>的2D/3D游戏引擎</li>
                                        <li>由游戏开发者社区共同维护和发展</li>
                                        <li>支持多平台导出：Windows、macOS、Linux、Web、移动端等</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "1. Godot引擎介绍（1.2页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>轻量级</strong>：下载包仅几十MB，启动速度快",
                        "<strong>节点树系统</strong>：直观的场景组织方式",
                        "<strong>GDScript语言</strong>：类似Python，易于学习",
                        "<strong>可视化编辑</strong>：强大的Inspector面板和场景编辑器",
                        "<strong>跨平台</strong>：一次开发，多平台运行"
                    ],
                    title: "Godot的特点",
                    intro: "<h2>1. Godot引擎介绍</h2><h3>Godot的特点</h3><ul>"
                }
            },
            {
                title: "1. Godot引擎介绍（1.3页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "游戏开发初学者",
                        "有一定编程基础（Scratch/Python）的学生",
                        "想要快速制作游戏原型的开发者",
                        "教育工作者和学生"
                    ],
                    title: "适合人群",
                    intro: "<h2>1. Godot引擎介绍</h2><h3>适合人群</h3><ul>"
                }
            },
            {
                title: "2. 为什么选择Godot 4.4（2.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "稳定性与兼容性",
                            content: `
                                <div class="content-block">
                                    <h2>2. 为什么选择Godot 4.4</h2>
                                    <h3>稳定性与兼容性</h3>
                                    <ul>
                                        <li><strong>成熟稳定</strong>：4.4是经过充分测试的稳定版本</li>
                                        <li><strong>教程丰富</strong>：已有大量学习资源和教程</li>
                                        <li><strong>社区支持</strong>：问题解决方案 readily available</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "2. 为什么选择Godot 4.4（2.2页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>版本一致性</strong>：确保所有学生使用相同版本，减少环境差异",
                        "<strong>教学适配</strong>：课程内容基于4.4特性设计",
                        "<strong>平滑过渡</strong>：掌握4.4后可轻松升级到更新版本"
                    ],
                    title: "学习优势",
                    intro: "<h2>2. 为什么选择Godot 4.4</h2><h3>学习优势</h3><ul>"
                }
            },
            {
                title: "2. 为什么选择Godot 4.4（2.3页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "改进的物理引擎",
                        "更好的渲染管线",
                        "优化的脚本系统",
                        "增强的导入/导出功能"
                    ],
                    title: "4.4版本亮点",
                    intro: "<h2>2. 为什么选择Godot 4.4</h2><h3>4.4版本亮点</h3><ul>"
                }
            },
            {
                title: "3. 课程内容概览（3.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "课程目标",
                            content: `
                                <div class="content-block">
                                    <h2>3. 课程内容概览</h2>
                                    <h3>课程目标</h3>
                                    <ul>
                                        <li>理解3D游戏开发的基本概念</li>
                                        <li>掌握Godot 4.4的核心功能</li>
                                        <li>完成可运行的3D游戏项目</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "3. 课程内容概览（3.2页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>第一阶段：核心知识学习</strong><ul><li>冒险游戏</li><li>基于基础项目进行任务驱动学习</li><li>掌握Godot核心概念与操作</li></ul>",
                        "<strong>第二阶段：创作与扩展</strong><ul><li>主题创作</li><li>基于基础项目进行创作驱动开发</li><li>在定制化AI助手的帮助下，实现个性化游戏功能</li></ul>"
                    ],
                    title: "课程结构",
                    intro: "<h2>3. 课程内容概览</h2><h3>课程结构</h3><ul>"
                }
            },
            {
                title: "3. 课程内容概览（3.3页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "完成3D游戏项目",
                        "具备阅读和修改游戏代码的能力",
                        "建立面对3D游戏项目的信心",
                        "掌握游戏开发的基本流程和方法"
                    ],
                    title: "学习成果",
                    intro: "<h2>3. 课程内容概览</h2><h3>学习成果</h3><ul>"
                }
            },
            {
                title: "4. 上课流程安排",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "每节课时间分配",
                            content: `
                                <div class="content-block">
                                    <h2>4. 上课流程安排</h2>
                                    <h3>每节课时间分配</h3>
                                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; font-family: monospace;">
                                        <div style="margin-bottom: 15px; padding: 15px; background: #e3f2fd; border-left: 4px solid #2196f3;">
                                            前半节课：任务式学习<br>
                                            - 按照任务清单完成练习<br>
                                            - 熟悉核心概念和原理<br>
                                            - 演示关键操作步骤
                                        </div>
                                        <div style="padding: 15px; background: #f3e5f5; border-left: 4px solid #9c27b0;">
                                            后半节课：学生探索<br>
                                            - 在项目中补充、尝试自己的想法<br>
                                            - 与AI助手合作，进行探索和实验<br>
                                            - 教师巡回指导与答疑
                                        </div>
                                    </div>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "5. 准备工作（5.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "下载Godot 4.4（方式一：自行下载-推荐）",
                            content: `
                                <div class="content-block">
                                    <h2>5. 准备工作</h2>
                                    <h3>下载Godot 4.4（方式一：自行下载-推荐）</h3>
                                    <ol>
                                        <li>访问Godot官网：https://godothub.com/</li>
                                        <li>点击"Download"下载页面</li>
                                        <li>找到"Godot 4.4"版本</li>
                                        <li>选择适合您操作系统的版本：
                                            <ul>
                                                <li>Windows：标准版本或C#版本</li>
                                                <li>macOS：通用二进制版本</li>
                                                <li>Linux：标准64位版本</li>
                                            </ul>
                                        </li>
                                    </ol>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "5. 准备工作（5.2页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "接收教师发送的Godot 4.4安装包",
                        "根据操作系统选择对应版本",
                        "按照教师指导进行安装"
                    ],
                    title: "下载Godot 4.4（方式二：教师提供）",
                    intro: "<h2>5. 准备工作</h2><h3>下载Godot 4.4（方式二：教师提供）</h3><ol>"
                }
            },
            {
                title: "5. 准备工作（5.3页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "打开Godot引擎",
                        "点击顶部菜单\"编辑\"→\"编辑器设置\"",
                        "在左侧选择\"导出\"",
                        "找到\"Web\"选项卡",
                        "点击\"下载\"按钮获取Web导出模板",
                        "或使用教师提供的预下载模板"
                    ],
                    title: "安装Web导出模板",
                    intro: "<h2>5. 准备工作</h2><h3>安装Web导出模板</h3><ol>"
                }
            },
            {
                title: "5. 准备工作（5.4页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "启动Godot 4.4",
                        "创建新项目测试基本功能",
                        "确认Web导出模板已正确安装",
                        "准备导入教师提供的项目文件"
                    ],
                    title: "验证安装",
                    intro: "<h2>5. 准备工作</h2><h3>验证安装</h3><ol>"
                }
            },
            {
                title: "6. 试玩环节（6.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "导入试玩项目",
                            content: `
                                <div class="content-block">
                                    <h2>6. 试玩环节</h2>
                                    <h3>导入试玩项目</h3>
                                    <ol>
                                        <li>启动Godot 4.4</li>
                                        <li>点击"导入"按钮</li>
                                        <li>选择教师提供的"试玩项目"文件夹</li>
                                        <li>等待项目导入完成</li>
                                        <li>点击"运行"按钮（或按F5）开始试玩</li>
                                    </ol>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "6. 试玩环节（6.2页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>试玩时间</strong>：15分钟",
                        "<strong>探索任务</strong>：尝试角色移动和跳跃",
                        "<strong>探索任务</strong>：测试相机控制",
                        "<strong>探索任务</strong>：观察游戏中的交互元素",
                        "<strong>探索任务</strong>：尝试不同的游戏功能",
                        "<strong>探索任务</strong>：记录你发现的游戏特性",
                        "<strong>讨论环节</strong>：你发现了哪些游戏功能？",
                        "<strong>讨论环节</strong>：最喜欢的游戏特性是什么？",
                        "<strong>讨论环节</strong>：有哪些功能你想了解如何实现？"
                    ],
                    title: "试玩探索",
                    intro: "<h2>6. 试玩环节</h2><h3>试玩探索</h3><ul>"
                }
            },
            {
                title: "7. 开始学习之旅（7.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "导入初始项目",
                            content: `
                                <div class="content-block">
                                    <h2>7. 开始学习之旅</h2>
                                    <h3>导入初始项目</h3>
                                    <ol>
                                        <li>在Godot中点击"项目"→"打开"</li>
                                        <li>选择教师提供的"初始项目"文件夹</li>
                                        <li>确认项目加载成功</li>
                                    </ol>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "7. 开始学习之旅（7.2页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>任务清单</strong>：每节课的详细步骤指导",
                        "<strong>参考脚本</strong>：遇到困难时的参考代码",
                        "<strong>在线文档</strong>：Godot官方文档和教程",
                        "<strong>教师指导</strong>：课堂上的个性化辅导"
                    ],
                    title: "学习资源",
                    intro: "<h2>7. 开始学习之旅</h2><h3>学习资源</h3><ul>"
                }
            },
            {
                title: "7. 开始学习之旅（7.3页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>动手实践</strong>：多尝试、多实验",
                        "<strong>记录问题</strong>：及时记录遇到的问题",
                        "<strong>交流讨论</strong>：与同学分享学习心得",
                        "<strong>循序渐进</strong>：按照任务清单逐步完成"
                    ],
                    title: "学习建议",
                    intro: "<h2>7. 开始学习之旅</h2><h3>学习建议</h3><ul>"
                }
            },
            {
                title: "7. 开始学习之旅（7.4页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "了解Godot 4.4的基本界面和操作",
                        "完成第一个游戏功能的实现",
                        "建立对3D游戏开发的初步认识"
                    ],
                    title: "今日学习目标",
                    intro: "<h2>7. 开始学习之旅</h2><h3>今日学习目标</h3><ul>"
                }
            },
            {
                title: "结语",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "期待与展望",
                            content: `
                                <div class="content-block">
                                    <h2>结语</h2>
                                    <h3>期待与展望</h3>
                                    <p>通过这5天的学习，你将：</p>
                                    <ul>
                                        <li>掌握Godot 4.4的核心功能</li>
                                        <li>完成两个完整的3D游戏项目</li>
                                        <li>建立游戏开发的信心和能力</li>
                                        <li>为未来的游戏创作之旅奠定基础</li>
                                    </ul>
                                    
                                    <h3>记住</h3>
                                    <p>游戏开发是一项创造性的技能，需要不断练习和探索。不要害怕犯错，每个错误都是学习的机会。让我们一起开始这段激动人心的游戏开发之旅吧！</p>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "附录：常见问题解答",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>Q: Godot与其他游戏引擎相比有什么优势？</strong><br>A: Godot完全免费开源，轻量级易学习，特别适合独立开发者和教育用途。",
                        "<strong>Q: 没有编程基础能学会吗？</strong><br>A: 可以！GDScript语法简单，类似Python，课程也是从基础开始，适合初学者。",
                        "<strong>Q: 课程结束后可以继续使用Godot吗？</strong><br>A: 当然可以！Godot是免费软件，你可以继续用它开发自己的游戏项目。",
                        "<strong>Q: 遇到技术问题怎么办？</strong><br>A: 课堂上有教师指导，也可以查阅Godot官方文档和社区论坛。"
                    ],
                    title: "常见问题解答",
                    intro: "<h2>附录：常见问题解答</h2>"
                }
            }
        ]
    },
    lesson2: {
        title: "CharacterBody3D节点与脚本编程复习",
        pages: [
            {
                title: "课程回顾与目标",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "课程回顾与目标",
                            content: `
                                <div class="content-block">
                                    <h2>课程回顾与目标</h2>
                                    <h3>第一节课内容回顾</h3>
                                    <ul>
                                        <li>Godot引擎基本概念和界面介绍</li>
                                        <li>创建玩家系统：角色模型、相机控制</li>
                                        <li>实现基本移动和跳跃功能</li>
                                        <li>鼠标控制相机视角</li>
                                    </ul>
                                    <h3>本节课学习目标</h3>
                                    <ul>
                                        <li>深入理解CharacterBody3D节点及其属性</li>
                                        <li>掌握常用子节点的使用方法</li>
                                        <li>理解碰撞检测的基本概念</li>
                                        <li>复习脚本编程的核心概念</li>
                                        <li>掌握常用函数的作用和使用方法</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "2. CharacterBody3D节点详解（2.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "什么是CharacterBody3D？",
                            content: `
                                <div class="content-block">
                                    <h2>2. CharacterBody3D节点详解</h2>
                                    <h3>什么是CharacterBody3D？</h3>
                                    <ul>
                                        <li>专为角色控制的3D物理体节点</li>
                                        <li>继承自PhysicsBody3D，具有物理特性</li>
                                        <li>专为玩家、NPC等可控制角色设计</li>
                                        <li>提供内置的移动和碰撞处理功能</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "2. CharacterBody3D节点详解（2.2.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "运动相关属性",
                            content: `
                                <div class="content-block">
                                    <h2>2. CharacterBody3D节点详解</h2>
                                    <h3>运动相关属性</h3>
                                    <ul>
                                        <li><code>motion_mode</code>：运动模式（地面、空中、漂浮等）</li>
                                        <li><code>floor_max_angle</code>：最大可行走坡度</li>
                                        <li><code>floor_snap_length</code>：吸附到地面的距离</li>
                                        <li><code>wall_min_slide_angle</code>：墙壁最小滑动角度</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "2. CharacterBody3D节点详解（2.2.2页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "物理相关属性",
                            content: `
                                <div class="content-block">
                                    <h2>2. CharacterBody3D节点详解</h2>
                                    <h3>物理相关属性</h3>
                                    <ul>
                                        <li><code>up_direction</code>：重力方向（通常为(0, 1, 0)）</li>
                                        <li><code>gravity_scale</code>：重力缩放系数</li>
                                        <li><code>platform_on_leave</code>：离开平台时的行为</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "2. CharacterBody3D节点详解（2.2.3页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "移动控制属性",
                            content: `
                                <div class="content-block">
                                    <h2>2. CharacterBody3D节点详解</h2>
                                    <h3>移动控制属性</h3>
                                    <ul>
                                        <li><code>slide_on_ceiling</code>：是否在天花板上滑动</li>
                                        <li><code>platform_floor_layers</code>：平台地面碰撞层</li>
                                        <li><code>platform_wall_layers</code>：平台墙壁碰撞层</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "2. CharacterBody3D节点详解（2.2.4页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "物理处理流程",
                            content: `
                                <div class="content-block">
                                    <h2>2. CharacterBody3D节点详解</h2>
                                    <h3>物理处理流程</h3>
                                    <ol>
                                        <li>接收用户输入</li>
                                        <li>计算预期移动向量</li>
                                        <li>调用move_and_slide()或move_and_collide()</li>
                                        <li>引擎处理碰撞和响应</li>
                                        <li>更新节点位置</li>
                                    </ol>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "3. 常用子节点介绍（3.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "MeshInstance3D节点",
                            content: `
                                <div class="content-block">
                                    <h2>3. 常用子节点介绍</h2>
                                    <h3>MeshInstance3D节点</h3>
                                    <p><strong>作用</strong>：为角色提供视觉表现</p>
                                    <h4>常用属性：</h4>
                                    <ul>
                                        <li><code>mesh</code>：网格资源（胶囊、立方体、自定义模型等）</li>
                                        <li><code>material_override</code>：材质覆盖</li>
                                        <li><code>cast_shadow</code>：是否投射阴影</li>
                                        <li><code>visible</code>：是否可见</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "3. 常用子节点介绍（3.2页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "CollisionShape3D节点",
                            content: `
                                <div class="content-block">
                                    <h2>3. 常用子节点介绍</h2>
                                    <h3>CollisionShape3D节点</h3>
                                    <p><strong>作用</strong>：定义物理碰撞形状</p>
                                    <h4>常用属性：</h4>
                                    <ul>
                                        <li><code>shape</code>：碰撞形状资源（胶囊、立方体、球体等）</li>
                                        <li><code>disabled</code>：是否禁用碰撞</li>
                                        <li><code>debug_color</code>：调试颜色（编辑器中显示）</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "4. 碰撞检测基本概念（4.1页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>碰撞层（Layers）</strong>：物体所属的碰撞层（最多32个）",
                        "<strong>碰撞掩码（Masks）</strong>：物体可以与哪些层发生碰撞",
                        "<strong>工作原理</strong>：当A的层与B的掩码有交集，且B的层与A的掩码有交集时，发生碰撞"
                    ],
                    title: "碰撞层与掩码",
                    intro: "<h2>4. 碰撞检测基本概念</h2><h3>碰撞层与掩码</h3><ul>"
                }
            },
            {
                title: "4. 碰撞检测基本概念（4.2.1页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>move_and_slide()</strong>：自动处理滑动和碰撞响应，适合角色移动，返回碰撞信息，自动处理斜坡、台阶等复杂地形",
                        "<strong>move_and_collide()</strong>：直接移动并检测碰撞，返回第一个碰撞信息，不会自动滑动，适合精确控制",
                        "<strong>test_move()</strong>：测试移动是否会导致碰撞，不实际移动，只返回布尔值，适合预判移动是否安全"
                    ],
                    title: "碰撞检测方法",
                    intro: "<h2>4. 碰撞检测基本概念</h2><h3>碰撞检测方法</h3><ul>"
                }
            },
            {
                title: "4. 碰撞检测基本概念（4.2.2页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "碰撞信息",
                            content: `
                                <div class="content-block">
                                    <h2>4. 碰撞检测基本概念</h2>
                                    <h3>碰撞信息</h3>
                                    <h4>KinematicCollision3D对象：</h4>
                                    <ul>
                                        <li><code>get_position()</code>：碰撞位置</li>
                                        <li><code>get_normal()</code>：碰撞法线</li>
                                        <li><code>get_collider()</code>：碰撞对象</li>
                                        <li><code>get_collider_shape()</code>：碰撞对象的形状</li>
                                        <li><code>get_travel()</code>：实际移动距离</li>
                                        <li><code>get_remainder()</code>：剩余未移动距离</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "5. 相机节点详解（5.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "Camera3D节点基础",
                            content: `
                                <div class="content-block">
                                    <h2>5. 相机节点详解</h2>
                                    <h3>Camera3D节点基础</h3>
                                    <ul>
                                        <li><strong>作用</strong>：定义游戏世界的视角和渲染方式</li>
                                        <li><strong>继承关系</strong>：继承自Camera3DBase，再继承自Node3D</li>
                                        <li><strong>类型</strong>：正交相机和透视相机（默认为透视相机）</li>
                                        <li><strong>重要性</strong>：决定了玩家如何观察和体验游戏世界</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "5. 相机节点详解（5.2.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "视角控制属性",
                            content: `
                                <div class="content-block">
                                    <h2>5. 相机节点详解</h2>
                                    <h3>视角控制属性</h3>
                                    <ul>
                                        <li><code>transform</code>：相机的位置、旋转和缩放</li>
                                        <li><code>fov</code>：视野角度（Field of View），默认75度</li>
                                        <li><code>near</code>：近裁剪平面距离，默认0.05</li>
                                        <li><code>far</code>：远裁剪平面距离，默认4000.0</li>
                                        <li><code>size</code>：正交相机的大小（仅正交相机有效）</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "5. 相机节点详解（5.2.2页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "渲染属性",
                            content: `
                                <div class="content-block">
                                    <h2>5. 相机节点详解</h2>
                                    <h3>渲染属性</h3>
                                    <ul>
                                        <li><code>current</code>：是否为当前活动相机</li>
                                        <li><code>cull_mask</code>：渲染层掩码（控制哪些层可见）</li>
                                        <li><code>environment</code>：环境资源（天空盒、雾效等）</li>
                                        <li><code>attributes</code>：相机属性资源（曝光、泛光等）</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "5. 相机节点详解（5.2.3页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "相机控制器结构",
                            content: `
                                <div class="content-block">
                                    <h2>5. 相机节点详解</h2>
                                    <h3>相机控制器结构</h3>
                                    <pre><code>Player (CharacterBody3D)
└── CameraController (Node3D)
    └── ThirdPersonCamera (Camera3D)</code></pre>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "5. 相机节点详解（5.2.4页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "相机跟随原理",
                            content: `
                                <div class="content-block">
                                    <h2>5. 相机节点详解</h2>
                                    <h3>相机跟随原理</h3>
                                    <ul>
                                        <li><strong>位置跟随</strong>：相机位置随角色位置变化</li>
                                        <li><strong>旋转控制</strong>：通过鼠标输入控制相机旋转</li>
                                        <li><strong>碰撞检测</strong>：避免相机穿过墙壁和物体</li>
                                        <li><strong>平滑移动</strong>：使用插值实现平滑的相机移动</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "5. 相机节点详解（5.2.5页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "常见相机类型",
                            content: `
                                <div class="content-block">
                                    <h2>5. 相机节点详解</h2>
                                    <h3>常见相机类型</h3>
                                    <ul>
                                        <li><strong>跟随相机</strong>：始终跟随角色，保持固定距离和角度</li>
                                        <li><strong>自由相机</strong>：可自由移动和旋转，不受角色限制</li>
                                        <li><strong>轨道相机</strong>：围绕目标点旋转，保持一定距离</li>
                                        <li><strong>第一人称相机</strong>：位于角色眼睛位置，提供沉浸式体验</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "6. 脚本编程基础（6.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "节点引用方法",
                            content: `
                                <div class="content-block">
                                    <h2>6. 脚本编程基础</h2>
                                    <h3>节点引用方法</h3>
                                    <ul>
                                        <li><strong>$符号</strong>：快速引用子节点（如：<code>$CameraController</code>）</li>
                                        <li><strong>get_node()</strong>：通过路径获取节点引用（如：<code>get_node("CameraController")</code>）</li>
                                        <li><strong>相对路径</strong>：使用"../"访问父节点（如：<code>get_node("../ParentNode")</code>）</li>
                                        <li><strong>绝对路径</strong>：从根节点开始的完整路径（如：<code>get_node("/root/Scene/Node")</code>）</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "6. 脚本编程基础（6.2.1页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "Export注释基本用法",
                            content: `
                                <div class="content-block">
                                    <h2>6. 脚本编程基础</h2>
                                    <h3>Export注释基本用法</h3>
                                    <pre><code>@export var speed = 5.0  # 在Inspector中显示为可编辑属性
@export var jump_force = 10.0
@export_range(0, 100, 1) var health = 100  # 带范围限制的导出变量</code></pre>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "6. 脚本编程基础（6.2.2页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "Onready注释基本用法",
                            content: `
                                <div class="content-block">
                                    <h2>6. 脚本编程基础</h2>
                                    <h3>Onready注释基本用法</h3>
                                    <pre><code>@onready var camera = $CameraController/ThirdPersonCamera
@onready var animation_player = $AnimationPlayer
@onready var collision_shape = $CollisionShape3D</code></pre>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "6. 脚本编程基础（6.2.3页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>作用</strong>：自动在_ready()函数调用前初始化变量，将节点引用赋值给变量",
                        "<strong>工作原理</strong>：Godot引擎在节点进入场景树后，但在调用_ready()之前，扫描所有@onready变量并执行赋值",
                        "<strong>代码转换</strong>：@onready var node = $Path 等价于在_ready()中写 node = get_node(\"Path\")"
                    ],
                    title: "Onready注释的作用机制",
                    intro: "<h2>6. 脚本编程基础</h2><h3>Onready注释的作用机制</h3><ul>"
                }
            },
            {
                title: "6. 脚本编程基础（6.2.4页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>调用时机</strong>：节点进入场景树后，在所有@onready变量初始化完成后调用",
                        "<strong>用途</strong>：初始化节点状态，执行需要在场景树准备好后才能进行的操作",
                        "<strong>特点</strong>：每个节点的生命周期中只调用一次",
                        "示例代码：",
                        "<pre><code>func _ready():</code></pre>",
                        "<pre><code>    # 此时@onready变量已经可用，可以直接使用</code></pre>",
                        "<pre><code>    gravity = ProjectSettings.get_setting(\"physics/3d/default_gravity\")</code></pre>",
                        "<pre><code>    print(\"相机节点: \", camera)  # camera是@onready变量，已初始化</code></pre>"
                    ],
                    title: "func _ready()函数详解",
                    intro: "<h2>6. 脚本编程基础</h2><h3>func _ready()函数详解</h3>"
                }
            },
            {
                title: "6. 脚本编程基础（6.2.5页，逐条）",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>节点创建</strong>：实例化节点，但尚未进入场景树",
                        "<strong>节点进入场景树</strong>：节点被添加到场景树中",
                        "<strong>@onready变量初始化</strong>：引擎扫描并初始化所有@onready变量",
                        "<strong>_ready()函数调用</strong>：执行节点和脚本中的_ready()函数",
                        "<strong>后续处理</strong>：开始执行_process()和_physics_process()等循环函数"
                    ],
                    title: "Onready注释与func _ready()的执行顺序",
                    intro: "<h2>6. 脚本编程基础</h2><h3>Onready注释与func _ready()的执行顺序</h3><ol>"
                }
            },
            {
                title: "6. 脚本编程基础（6.2.6页，一次性）",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "两者对比与选择建议",
                            content: `
                                <div class="content-block">
                                    <h2>6. 脚本编程基础</h2>
                                    <h3>两者对比与选择建议</h3>
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>特性</th>
                                                <th>@onready注释</th>
                                                <th>func _ready()</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td><strong>初始化时机</strong></td>
                                                <td>在_ready()之前</td>
                                                <td>在@onready变量初始化后</td>
                                            </tr>
                                            <tr>
                                                <td><strong>适用场景</strong></td>
                                                <td>简单的节点引用赋值</td>
                                                <td>复杂的初始化逻辑</td>
                                            </tr>
                                            <tr>
                                                <td><strong>代码简洁性</strong></td>
                                                <td>高（一行完成）</td>
                                                <td>需要多行代码</td>
                                            </tr>
                                            <tr>
                                                <td><strong>灵活性</strong></td>
                                                <td>低（仅限简单赋值）</td>
                                                <td>高（可执行任意逻辑）</td>
                                            </tr>
                                            <tr>
                                                <td><strong>错误处理</strong></td>
                                                <td>难以添加错误处理</td>
                                                <td>可添加完整错误处理</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "7. 实践练习",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "实践练习",
                            content: `
                                <div class="content-block">
                                    <h2>7. 实践练习</h2>
                                    <p>现在让我们通过实际练习来巩固今天学习的知识！</p>
                                    <h3>练习目标：</h3>
                                    <ul>
                                        <li>创建一个CharacterBody3D角色</li>
                                        <li>添加MeshInstance3D和CollisionShape3D子节点</li>
                                        <li>编写脚本实现基本移动控制</li>
                                        <li>理解@onready和@export的使用</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "8. 下节课预告",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "下节课预告",
                            content: `
                                <div class="content-block">
                                    <h2>8. 下节课预告</h2>
                                    <h3>下次课程我们将学习：</h3>
                                    <ul>
                                        <li>更复杂的角色控制逻辑</li>
                                        <li>高级碰撞检测技巧</li>
                                        <li>动画系统的使用</li>
                                        <li>游戏场景的构建</li>
                                    </ul>
                                    <p>请提前准备好开发环境，我们下节课见！</p>
                                </div>
                            `
                        }
                    ]
                }
            },
            {
                title: "附录：常见问题解答",
                content: {
                    type: "逐条",
                    sentences: [
                        "<strong>Q: CharacterBody3D和RigidBody3D的主要区别是什么？</strong><br>A: CharacterBody3D适合玩家控制的角色，可以精确控制移动；RigidBody3D适合完全物理模拟的物体，受力和速度影响。",
                        "<strong>Q: 为什么有时move_and_slide()后角色会卡在墙上？</strong><br>A: 可能是wall_min_slide_angle设置过小，或者碰撞形状不合理。调整这些参数通常可以解决问题。",
                        "<strong>Q: @onready和get_node()有什么区别？</strong><br>A: @onready在_ready()之前执行，可以避免空引用错误；get_node()需要在_ready()或之后调用。@onready更简洁，但只能用于场景树中已存在的节点。",
                        "<strong>Q: _physics_process和_process有什么区别？</strong><br>A: _physics_process与物理引擎同步，适合处理移动和碰撞；_process与渲染同步，适合处理动画和UI。通常移动逻辑放在_physics_process中。"
                    ],
                    title: "常见问题解答",
                    intro: "<h2>附录：常见问题解答</h2>"
                }
            }
        ]
    },
    lesson3: {
        title: "预留课程3",
        pages: [
            {
                title: "预留内容",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "预留内容",
                            content: `
                                <div class="content-block">
                                    <h2>L3. 预留课程3</h2>
                                    <p>此课程页面预留，待添加内容。</p>
                                    <p>您可以通过修改 <code>courseData.js</code> 文件来添加具体的课程内容。</p>
                                    <h3>建议添加的内容结构：</h3>
                                    <ul>
                                        <li>具体的Godot功能模块介绍</li>
                                        <li>实践项目步骤</li>
                                        <li>代码示例和解释</li>
                                        <li>练习题和作业</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            }
        ]
    },
    lesson4: {
        title: "预留课程4",
        pages: [
            {
                title: "预留内容",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "预留内容",
                            content: `
                                <div class="content-block">
                                    <h2>L4. 预留课程4</h2>
                                    <p>此课程页面预留，待添加内容。</p>
                                    <p>您可以通过修改 <code>courseData.js</code> 文件来添加具体的课程内容。</p>
                                    <h3>建议添加的内容结构：</h3>
                                    <ul>
                                        <li>高级功能介绍</li>
                                        <li>复杂项目开发</li>
                                        <li>性能优化技巧</li>
                                        <li>调试和错误处理</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            }
        ]
    },
    lesson5: {
        title: "预留课程5",
        pages: [
            {
                title: "预留内容",
                content: {
                    type: "一次性",
                    sections: [
                        {
                            title: "预留内容",
                            content: `
                                <div class="content-block">
                                    <h2>L5. 预留课程5</h2>
                                    <p>此课程页面预留，待添加内容。</p>
                                    <p>您可以通过修改 <code>courseData.js</code> 文件来添加具体的课程内容。</p>
                                    <h3>建议添加的内容结构：</h3>
                                    <ul>
                                        <li>项目总结和展示</li>
                                        <li>扩展功能开发</li>
                                        <li>发布和导出</li>
                                        <li>后续学习路径</li>
                                    </ul>
                                </div>
                            `
                        }
                    ]
                }
            }
        ]
    }
};

// 内容加载器
class ContentLoader {
    static loadLessonContent(lessonNumber) {
        const lessonKey = `lesson${lessonNumber}`;
        const lessonData = courseData[lessonKey];
        
        if (!lessonData) return null;
        
        const lessonElement = document.getElementById(`lesson${lessonNumber}`);
        if (!lessonElement) return null;
        
        // 清空现有内容
        lessonElement.innerHTML = '';
        
        // 添加页面内容
        lessonData.pages.forEach((page, index) => {
            const pageElement = document.createElement('div');
            pageElement.className = 'page';
            pageElement.dataset.page = index + 1;
            pageElement.dataset.displayType = page.content.type;
            
            if (index === 0) {
                pageElement.classList.add('active');
            }
            
            if (page.content.type === "一次性") {
                // 一次性显示的内容
                let fullContent = `<h1>${lessonData.title}</h1>`;
                page.content.sections.forEach(section => {
                    fullContent += section.content;
                });
                pageElement.innerHTML = fullContent;
            } else if (page.content.type === "逐条") {
                // 逐条显示的内容
                let contentHTML = `<h1>${lessonData.title}</h1>`;
                contentHTML += page.content.intro;
                
                page.content.sentences.forEach((sentence, idx) => {
                    const stepClass = idx === 0 ? 'step-content visible' : 'step-content hidden';
                    contentHTML += `<li class="${stepClass}">${sentence}</li>`;
                });
                contentHTML += '</ul>';
                
                pageElement.innerHTML = contentHTML;
            }
            
            lessonElement.appendChild(pageElement);
        });
        
        return lessonData.pages.length;
    }
    
    static loadAllLessons() {
        Object.keys(courseData).forEach((lessonKey, index) => {
            const lessonNumber = index + 1;
            this.loadLessonContent(lessonNumber);
        });
    }
}

// 导出供外部使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { courseData, ContentLoader };
} else {
    // 浏览器环境，将ContentLoader挂载到全局对象
    window.ContentLoader = ContentLoader;
    window.courseData = courseData;
}
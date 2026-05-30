(function() {
    'use strict';

    var STORAGE_KEY = 'algorithm_solutions';
    var DIFFICULTY_CONFIG = {
        Easy: { color: '#10b981', label: '简单' },
        Medium: { color: '#f59e0b', label: '中等' },
        Hard: { color: '#ef4444', label: '困难' }
    };

    var COMMON_TAGS = [
        '数组', '字符串', '哈希表', '双指针', '滑动窗口',
        '栈', '队列', '链表', '树', '二叉树', '二叉搜索树',
        '动态规划', '贪心算法', '回溯', '递归', '分治',
        '广度优先搜索', '深度优先搜索', '图', '位运算',
        '数学', '排序', '二分查找', '前缀和'
    ];

    var state = {
        problems: [],
        selectedTags: [],
        searchKeyword: '',
        editingId: null,
        formTags: [],
        currentDetailId: null
    };

    function isValidDifficulty(diff) {
        return diff === 'Easy' || diff === 'Medium' || diff === 'Hard';
    }

    function loadData() {
        try {
            var stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                var data = JSON.parse(stored);
                state.problems = data.filter(function(p) {
                    return isValidDifficulty(p.difficulty);
                });
                if (state.problems.length !== data.length) {
                    console.warn('已过滤', data.length - state.problems.length, '条难度字段无效的数据');
                    saveData();
                }
            } else {
                state.problems = getSampleData();
                saveData();
            }
        } catch (e) {
            console.error('加载数据失败:', e);
            state.problems = [];
        }
    }

    function saveData() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.problems));
        } catch (e) {
            console.error('保存数据失败:', e);
            alert('保存失败，请检查浏览器存储空间');
        }
    }

    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    function getSampleData() {
        var today = new Date().toISOString().split('T')[0];
        var yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        var twoDaysAgo = new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0];
        var threeDaysAgo = new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0];

        var s1 = '给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标。\n\n解法思路：\n1. 暴力解法：两层循环，时间O(n²)，空间O(1)\n2. 哈希表优化：遍历一次，用哈希表存储已访问元素及其下标\n   - 对于每个元素 nums[i]，检查 target - nums[i] 是否在哈希表中\n   - 若存在，返回两个下标；若不存在，将当前元素存入哈希表\n\nPython代码关键点：\n- 使用 enumerate 同时获取索引和值\n- 字典存储 {值: 索引}\n\n边界情况：\n- 数组长度小于2？题目保证有解\n- 同一元素不能重复使用';

        var s2 = '给你单链表的头节点 head，请你反转链表，并返回反转后的链表。\n\n解法思路：\n方法1：迭代法\n- 初始化 prev = None, curr = head\n- 遍历链表：保存 next，将 curr.next 指向 prev\n- prev 和 curr 各前进一位\n- 最后 prev 就是新的头节点\n\n方法2：递归法\n- 递归到链表尾部，从后往前反转\n- 关键：head.next.next = head; head.next = None\n\nPython代码关键点：\n- 注意节点交换的顺序，避免断链\n- 递归终止条件：head is None or head.next is None';

        var s3 = '给定一个字符串 s，请你找出其中不含有重复字符的最长子串的长度。\n\n解法思路：滑动窗口\n- 使用左右指针维护一个窗口 [left, right]\n- 用哈希表记录字符最后出现的位置\n- 右指针向右移动，若遇到重复字符\n  - 更新左指针为 max(left, 重复字符位置 + 1)\n- 每次更新哈希表和最大长度\n\nPython代码关键点：\n- 用字典存储字符的最新索引\n- left 只前进不后退\n- 窗口长度 = right - left + 1\n\n示例：abcabcbb\n- 窗口 abc 遇到 a  left移动到1  窗口 bca ...';

        var s4 = '给你一个字符串 s，找到 s 中最长的回文子串。\n\n解法思路：中心扩展法\n- 回文有两种形式：奇数长度和偶数长度\n- 遍历每个字符，作为回文中心向两边扩展\n- 对于奇数长度：中心是一个字符\n- 对于偶数长度：中心是两个相邻字符\n- 记录最长回文的起始位置和长度\n\nPython代码关键点：\n- 定义 helper(left, right) 函数返回以 left,right 为中心的最长回文\n- 比较并更新最大长度和起始位置\n- 最后用切片 s[start:start+max_len] 返回结果\n\n时间复杂度 O(n²)，空间复杂度 O(1)\n\n进阶：Manacher 算法可达到 O(n) 时间复杂度';

        var s5 = '给定 n 个非负整数表示每个宽度为 1 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。\n\n解法思路：双指针法\n- 每个位置能接的雨水量 = min(左边最高高度, 右边最高高度) - 当前高度\n- 用 left_max 和 right_max 记录左右两边的最高高度\n- 左指针从左往右，右指针从右往左\n- 若 left_max < right_max，说明左指针位置的水量由左边界决定\n  - 左指针右移，若当前高度 < left_max，累加水量；否则更新 left_max\n- 反之同理\n\nPython代码关键点：\n- 初始化 left=0, right=len(height)-1\n- 初始化 left_max=0, right_max=0, result=0\n- while left < right 循环移动指针\n\n这个方法很巧妙，时间 O(n)，空间 O(1)';

        return [
            {
                id: generateId(),
                problemId: '1',
                title: '两数之和',
                difficulty: 'Easy',
                tags: ['数组', '哈希表'],
                solution: s1,
                timeComplexity: 'O(n)',
                spaceComplexity: 'O(n)',
                lastReviewDate: today,
                mastery: 5
            },
            {
                id: generateId(),
                problemId: '206',
                title: '反转链表',
                difficulty: 'Easy',
                tags: ['链表', '递归'],
                solution: s2,
                timeComplexity: 'O(n)',
                spaceComplexity: 'O(1)',
                lastReviewDate: yesterday,
                mastery: 4
            },
            {
                id: generateId(),
                problemId: '3',
                title: '无重复字符的最长子串',
                difficulty: 'Medium',
                tags: ['字符串', '滑动窗口', '哈希表'],
                solution: s3,
                timeComplexity: 'O(n)',
                spaceComplexity: 'O(min(m, n))',
                lastReviewDate: twoDaysAgo,
                mastery: 3
            },
            {
                id: generateId(),
                problemId: '5',
                title: '最长回文子串',
                difficulty: 'Medium',
                tags: ['字符串', '动态规划', '双指针'],
                solution: s4,
                timeComplexity: 'O(n²)',
                spaceComplexity: 'O(1)',
                lastReviewDate: threeDaysAgo,
                mastery: 2
            },
            {
                id: generateId(),
                problemId: '42',
                title: '接雨水',
                difficulty: 'Hard',
                tags: ['数组', '双指针', '动态规划', '栈'],
                solution: s5,
                timeComplexity: 'O(n)',
                spaceComplexity: 'O(1)',
                lastReviewDate: threeDaysAgo,
                mastery: 1
            }
        ];
    }

    function addProblem(data) {
        var problem = {
            id: generateId(),
            problemId: data.problemId,
            title: data.title,
            difficulty: data.difficulty,
            tags: data.tags,
            solution: data.solution,
            timeComplexity: data.timeComplexity,
            spaceComplexity: data.spaceComplexity,
            lastReviewDate: data.lastReviewDate,
            mastery: data.mastery
        };
        state.problems.unshift(problem);
        saveData();
        return problem;
    }

    function updateProblem(id, data) {
        var index = state.problems.findIndex(function(p) { return p.id === id; });
        if (index !== -1) {
            state.problems[index] = {
                id: state.problems[index].id,
                problemId: data.problemId,
                title: data.title,
                difficulty: data.difficulty,
                tags: data.tags,
                solution: data.solution,
                timeComplexity: data.timeComplexity,
                spaceComplexity: data.spaceComplexity,
                lastReviewDate: data.lastReviewDate,
                mastery: data.mastery
            };
            saveData();
            return state.problems[index];
        }
        return null;
    }

    function deleteProblem(id) {
        var index = state.problems.findIndex(function(p) { return p.id === id; });
        if (index !== -1) {
            state.problems.splice(index, 1);
            saveData();
            return true;
        }
        return false;
    }

    function getProblem(id) {
        return state.problems.find(function(p) { return p.id === id; });
    }

    function getFilteredProblems() {
        var filtered = state.problems.slice();

        if (state.searchKeyword) {
            var keyword = state.searchKeyword.toLowerCase().trim();
            filtered = filtered.filter(function(p) {
                var matchId = p.problemId.toLowerCase().indexOf(keyword) !== -1;
                var matchTitle = p.title.toLowerCase().indexOf(keyword) !== -1;
                var matchTag = p.tags.some(function(tag) {
                    return tag.toLowerCase() === keyword;
                });
                return matchId || matchTitle || matchTag;
            });
        }

        if (state.selectedTags.length > 0) {
            filtered = filtered.filter(function(p) {
                return state.selectedTags.every(function(tag) {
                    return p.tags.indexOf(tag) !== -1;
                });
            });
        }

        return filtered;
    }

    function getAllTags() {
        var tagSet = {};
        state.problems.forEach(function(p) {
            p.tags.forEach(function(tag) {
                tagSet[tag] = true;
            });
        });
        return Object.keys(tagSet).sort();
    }

    function getDifficultyStats() {
        var stats = { Easy: 0, Medium: 0, Hard: 0 };
        state.problems.forEach(function(p) {
            if (stats[p.difficulty] !== undefined) {
                stats[p.difficulty]++;
            }
        });
        return stats;
    }

    function drawPieChart(canvas, stats) {
        var ctx = canvas.getContext('2d');
        var width = canvas.width;
        var height = canvas.height;
        var centerX = width / 2;
        var centerY = height / 2;
        var radius = Math.min(width, height) / 2 - 20;
        var total = stats.Easy + stats.Medium + stats.Hard;

        ctx.clearRect(0, 0, width, height);

        if (total === 0) {
            ctx.fillStyle = '#64748b';
            ctx.font = '14px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('暂无题目数据', centerX, centerY);
            return;
        }

        var difficulties = ['Easy', 'Medium', 'Hard'];
        var startAngle = -Math.PI / 2;

        difficulties.forEach(function(diff) {
            var count = stats[diff];
            if (count === 0) return;

            var sliceAngle = (count / total) * Math.PI * 2;
            var endAngle = startAngle + sliceAngle;
            var midAngle = startAngle + sliceAngle / 2;

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.closePath();
            ctx.fillStyle = DIFFICULTY_CONFIG[diff].color;
            ctx.fill();

            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 2;
            ctx.stroke();

            if (count > 0 && total > 0) {
                var labelRadius = radius * 0.65;
                var labelX = centerX + Math.cos(midAngle) * labelRadius;
                var labelY = centerY + Math.sin(midAngle) * labelRadius;
                var percentage = ((count / total) * 100).toFixed(0);

                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 14px JetBrains Mono, monospace';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(String(count), labelX, labelY - 8);
                ctx.font = '11px JetBrains Mono, monospace';
                ctx.fillText(percentage + '%', labelX, labelY + 10);
            }

            startAngle = endAngle;
        });

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
    }

    function renderChartLegend(stats) {
        var legendEl = document.getElementById('chartLegend');
        var total = stats.Easy + stats.Medium + stats.Hard;

        legendEl.innerHTML = '';

        ['Easy', 'Medium', 'Hard'].forEach(function(diff) {
            var count = stats[diff];
            var percentage = total > 0 ? ((count / total) * 100).toFixed(1) : '0';
            var item = document.createElement('div');
            item.className = 'legend-item';
            item.innerHTML =
                '<div class="legend-label">' +
                    '<div class="legend-color" style="background-color: ' + DIFFICULTY_CONFIG[diff].color + '"></div>' +
                    '<span>' + DIFFICULTY_CONFIG[diff].label + '</span>' +
                '</div>' +
                '<span class="legend-count">' + count + ' (' + percentage + '%)</span>';
            legendEl.appendChild(item);
        });

        document.getElementById('totalCount').textContent = total;
    }

    function renderTagFilterList() {
        var container = document.getElementById('tagFilterList');
        var allTags = getAllTags();

        container.innerHTML = '';

        if (allTags.length === 0) {
            container.innerHTML = '<span style="color: var(--text-muted); font-size: 12px;">暂无标签</span>';
            return;
        }

        allTags.forEach(function(tag) {
            var tagEl = document.createElement('span');
            tagEl.className = 'tag-filter-item';
            if (state.selectedTags.indexOf(tag) !== -1) {
                tagEl.classList.add('active');
            }
            tagEl.textContent = tag;
            tagEl.addEventListener('click', function() { toggleTagFilter(tag); });
            container.appendChild(tagEl);
        });
    }

    function toggleTagFilter(tag) {
        var index = state.selectedTags.indexOf(tag);
        if (index === -1) {
            state.selectedTags.push(tag);
        } else {
            state.selectedTags.splice(index, 1);
        }
        renderTagFilterList();
        renderProblemList();
        updateFilterInfo();
    }

    function updateFilterInfo() {
        var infoEl = document.getElementById('filterInfo');
        var filtered = getFilteredProblems();
        var total = state.problems.length;

        var info = '显示 ' + filtered.length + ' / ' + total + ' 道题';
        if (state.searchKeyword) {
            info += ' · 搜索: "' + state.searchKeyword + '"';
        }
        if (state.selectedTags.length > 0) {
            info += ' · 标签: ' + state.selectedTags.join(', ');
        }

        infoEl.textContent = info;
    }

    function renderStars(count, clickable) {
        var html = '';
        for (var i = 1; i <= 5; i++) {
            var starClass = i <= count ? 'mastery-star filled' : 'mastery-star';
            var clickAttr = clickable ? 'onclick="window.setMasteryFromStars(' + i + ')"' : '';
            html += '<span class="' + starClass + '" ' + clickAttr + '>★</span>';
        }
        return html;
    }

    function renderProblemList() {
        var grid = document.getElementById('problemGrid');
        var emptyState = document.getElementById('emptyState');
        var problems = getFilteredProblems();

        grid.innerHTML = '';

        if (state.problems.length === 0) {
            emptyState.style.display = 'block';
            grid.style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        grid.style.display = 'grid';

        if (problems.length === 0) {
            emptyState.style.display = 'block';
            emptyState.innerHTML =
                '<div class="empty-icon">🔍</div>' +
                '<h3>没有匹配的题目</h3>' +
                '<p>试试修改搜索条件或清除筛选</p>';
            grid.style.display = 'none';
            return;
        }

        problems.forEach(function(problem, index) {
            var card = document.createElement('div');
            card.className = 'problem-card animate-in';
            card.style.animationDelay = (index * 0.03) + 's';

            var tagsHtml = problem.tags.map(function(tag) {
                return '<span class="problem-tag">' + escapeHtml(tag) + '</span>';
            }).join('');

            card.innerHTML =
                '<div class="problem-card-header">' +
                    '<span class="problem-id">#' + escapeHtml(problem.problemId) + '</span>' +
                    '<span class="difficulty-badge difficulty-' + problem.difficulty.toLowerCase() + '">' +
                        DIFFICULTY_CONFIG[problem.difficulty].label +
                    '</span>' +
                '</div>' +
                '<div class="problem-title">' + escapeHtml(problem.title) + '</div>' +
                '<div class="problem-tags">' + tagsHtml + '</div>' +
                '<div class="problem-footer">' +
                    '<div class="complexity-info">' +
                        '时间 <span>' + escapeHtml(problem.timeComplexity) + '</span> · 空间 <span>' + escapeHtml(problem.spaceComplexity) + '</span>' +
                    '</div>' +
                    '<div class="mastery-display">' +
                        renderStars(problem.mastery) +
                    '</div>' +
                '</div>';

            card.addEventListener('click', function() { showDetail(problem.id); });
            grid.appendChild(card);
        });
    }

    function showDetail(id) {
        var problem = getProblem(id);
        if (!problem) return;

        state.currentDetailId = id;

        var content = document.getElementById('detailContent');
        var tagsHtml = problem.tags.map(function(tag) {
            return '<span class="problem-tag">' + escapeHtml(tag) + '</span>';
        }).join(' ');

        content.innerHTML =
            '<div class="detail-row">' +
                '<div class="detail-section">' +
                    '<div class="detail-label">题目编号</div>' +
                    '<div class="detail-value">#' + escapeHtml(problem.problemId) + '</div>' +
                '</div>' +
                '<div class="detail-section">' +
                    '<div class="detail-label">难度</div>' +
                    '<div class="detail-value">' +
                        '<span class="difficulty-badge difficulty-' + problem.difficulty.toLowerCase() + '">' +
                            DIFFICULTY_CONFIG[problem.difficulty].label +
                        '</span>' +
                    '</div>' +
                '</div>' +
                '<div class="detail-section">' +
                    '<div class="detail-label">掌握程度</div>' +
                    '<div class="detail-value">' +
                        renderStars(problem.mastery) +
                        '<span style="margin-left: 8px; color: var(--text-secondary);">' + problem.mastery + '/5</span>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div class="detail-section">' +
                '<div class="detail-label">题名</div>' +
                '<div class="detail-value">' + escapeHtml(problem.title) + '</div>' +
            '</div>' +
            '<div class="detail-section">' +
                '<div class="detail-label">分类标签</div>' +
                '<div class="detail-value">' + tagsHtml + '</div>' +
            '</div>' +
            '<div class="detail-row">' +
                '<div class="detail-section">' +
                    '<div class="detail-label">时间复杂度</div>' +
                    '<div class="detail-value">' + escapeHtml(problem.timeComplexity) + '</div>' +
                '</div>' +
                '<div class="detail-section">' +
                    '<div class="detail-label">空间复杂度</div>' +
                    '<div class="detail-value">' + escapeHtml(problem.spaceComplexity) + '</div>' +
                '</div>' +
                '<div class="detail-section">' +
                    '<div class="detail-label">最近复习</div>' +
                    '<div class="detail-value">' + (problem.lastReviewDate || '未记录') + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="detail-section">' +
                '<div class="detail-label">解题思路</div>' +
                '<div class="detail-value solution">' + escapeHtml(problem.solution) + '</div>' +
            '</div>';

        document.getElementById('detailTitle').textContent = '#' + problem.problemId + ' ' + problem.title;
        document.getElementById('detailModalOverlay').classList.add('active');
    }

    function hideDetail() {
        document.getElementById('detailModalOverlay').classList.remove('active');
        state.currentDetailId = null;
    }

    function openModal(id) {
        if (id === undefined) id = null;
        state.editingId = id;
        state.formTags = [];

        var modal = document.getElementById('modalOverlay');
        var title = document.getElementById('modalTitle');

        if (id) {
            var problem = getProblem(id);
            if (!problem) return;

            title.textContent = '编辑题目';
            document.getElementById('problemId').value = id;
            document.getElementById('problemIdInput').value = problem.problemId;
            document.getElementById('title').value = problem.title;
            document.getElementById('difficulty').value = problem.difficulty;
            document.getElementById('solution').value = problem.solution;
            document.getElementById('timeComplexity').value = problem.timeComplexity;
            document.getElementById('spaceComplexity').value = problem.spaceComplexity;
            document.getElementById('lastReviewDate').value = problem.lastReviewDate || '';
            document.getElementById('mastery').value = problem.mastery;
            document.getElementById('masteryValue').textContent = problem.mastery;

            state.formTags = problem.tags.slice();
        } else {
            title.textContent = '新增题目';
            document.getElementById('problemForm').reset();
            document.getElementById('problemId').value = '';
            document.getElementById('mastery').value = 3;
            document.getElementById('masteryValue').textContent = '3';
            document.getElementById('lastReviewDate').value = new Date().toISOString().split('T')[0];
            state.formTags = [];
        }

        renderFormTags();
        renderMasteryStars();
        renderTagSuggestions();
        modal.classList.add('active');
    }

    function closeModal() {
        document.getElementById('modalOverlay').classList.remove('active');
        state.editingId = null;
        state.formTags = [];
    }

    function renderFormTags() {
        var container = document.getElementById('selectedTags');
        container.innerHTML = '';

        state.formTags.forEach(function(tag) {
            var tagEl = document.createElement('span');
            tagEl.className = 'selected-tag';
            tagEl.innerHTML =
                escapeHtml(tag) +
                ' <span class="selected-tag-remove" data-tag="' + escapeHtml(tag) + '">×</span>';
            container.appendChild(tagEl);
        });

        container.querySelectorAll('.selected-tag-remove').forEach(function(el) {
            el.addEventListener('click', function(e) {
                e.stopPropagation();
                removeFormTag(el.getAttribute('data-tag'));
            });
        });
    }

    function addFormTag(tag) {
        tag = tag.trim();
        if (tag && state.formTags.indexOf(tag) === -1) {
            state.formTags.push(tag);
            renderFormTags();
        }
        document.getElementById('tagInput').value = '';
        renderTagSuggestions();
    }

    function removeFormTag(tag) {
        var index = state.formTags.indexOf(tag);
        if (index !== -1) {
            state.formTags.splice(index, 1);
            renderFormTags();
            renderTagSuggestions();
        }
    }

    function renderTagSuggestions() {
        var container = document.getElementById('tagSuggestions');
        var input = document.getElementById('tagInput').value.toLowerCase().trim();

        var suggestions = COMMON_TAGS.filter(function(tag) {
            return tag.toLowerCase().indexOf(input) !== -1 &&
                   state.formTags.indexOf(tag) === -1;
        }).slice(0, 12);

        if (suggestions.length === 0) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = '';
        suggestions.forEach(function(tag) {
            var tagEl = document.createElement('span');
            tagEl.className = 'tag-suggestion';
            tagEl.textContent = tag;
            tagEl.addEventListener('click', function() { addFormTag(tag); });
            container.appendChild(tagEl);
        });
    }

    function renderMasteryStars() {
        var container = document.getElementById('masteryStars');
        var value = parseInt(document.getElementById('mastery').value);
        container.innerHTML = renderStars(value, true);
    }

    window.setMasteryFromStars = function(value) {
        document.getElementById('mastery').value = value;
        document.getElementById('masteryValue').textContent = value;
        renderMasteryStars();
    };

    function handleFormSubmit(e) {
        e.preventDefault();

        if (state.formTags.length === 0) {
            alert('请至少添加一个分类标签');
            return;
        }

        var difficultyValue = document.getElementById('difficulty').value;
        if (!isValidDifficulty(difficultyValue)) {
            alert('难度必须是 Easy、Medium 或 Hard');
            return;
        }

        var data = {
            problemId: document.getElementById('problemIdInput').value.trim(),
            title: document.getElementById('title').value.trim(),
            difficulty: difficultyValue,
            tags: state.formTags.slice(),
            solution: document.getElementById('solution').value.trim(),
            timeComplexity: document.getElementById('timeComplexity').value.trim(),
            spaceComplexity: document.getElementById('spaceComplexity').value.trim(),
            lastReviewDate: document.getElementById('lastReviewDate').value,
            mastery: parseInt(document.getElementById('mastery').value)
        };

        if (state.editingId) {
            updateProblem(state.editingId, data);
        } else {
            addProblem(data);
        }

        closeModal();
        refreshAll();
    }

    function exportToJson() {
        var data = {
            exportDate: new Date().toISOString(),
            totalCount: state.problems.length,
            problems: state.problems
        };

        var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        var dateStr = new Date().toISOString().split('T')[0];
        a.download = '算法题解_' + dateStr + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    function escapeHtml(text) {
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function handleSearch(e) {
        state.searchKeyword = e.target.value;
        renderProblemList();
        updateFilterInfo();
    }

    function handleTagInputKeydown(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            var value = e.target.value.trim();
            if (value) {
                addFormTag(value);
            }
        }
    }

    function handleMasteryChange(e) {
        document.getElementById('masteryValue').textContent = e.target.value;
        renderMasteryStars();
    }

    function handleDeleteFromDetail() {
        if (!state.currentDetailId) return;
        if (!confirm('确定要删除这道题目吗？此操作不可恢复。')) return;

        deleteProblem(state.currentDetailId);
        hideDetail();
        refreshAll();
    }

    function handleEditFromDetail() {
        if (!state.currentDetailId) return;
        hideDetail();
        openModal(state.currentDetailId);
    }

    function clearFilters() {
        state.selectedTags = [];
        state.searchKeyword = '';
        document.getElementById('searchInput').value = '';
        renderTagFilterList();
        renderProblemList();
        updateFilterInfo();
    }

    function refreshAll() {
        var stats = getDifficultyStats();
        drawPieChart(document.getElementById('pieChart'), stats);
        renderChartLegend(stats);
        renderTagFilterList();
        renderProblemList();
        updateFilterInfo();
    }

    function bindEvents() {
        document.getElementById('searchInput').addEventListener('input', handleSearch);
        document.getElementById('addBtn').addEventListener('click', function() { openModal(); });
        document.getElementById('exportBtn').addEventListener('click', exportToJson);
        document.getElementById('clearTagsBtn').addEventListener('click', clearFilters);

        document.getElementById('problemForm').addEventListener('submit', handleFormSubmit);
        document.getElementById('cancelBtn').addEventListener('click', closeModal);
        document.getElementById('modalClose').addEventListener('click', closeModal);

        document.getElementById('tagInput').addEventListener('keydown', handleTagInputKeydown);
        document.getElementById('tagInput').addEventListener('input', renderTagSuggestions);
        document.getElementById('mastery').addEventListener('input', handleMasteryChange);

        document.getElementById('detailClose').addEventListener('click', hideDetail);
        document.getElementById('detailCancelBtn').addEventListener('click', hideDetail);
        document.getElementById('editFromDetailBtn').addEventListener('click', handleEditFromDetail);
        document.getElementById('deleteFromDetailBtn').addEventListener('click', handleDeleteFromDetail);

        document.getElementById('modalOverlay').addEventListener('click', function(e) {
            if (e.target.id === 'modalOverlay') closeModal();
        });
        document.getElementById('detailModalOverlay').addEventListener('click', function(e) {
            if (e.target.id === 'detailModalOverlay') hideDetail();
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
                hideDetail();
            }
        });
    }

    function init() {
        loadData();
        bindEvents();
        refreshAll();
    }

    document.addEventListener('DOMContentLoaded', init);
})();

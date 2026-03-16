import os
import re

file_path = r'a:\learning\Collegedemonew\sggs-website\src\pages\Home.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Extract the Control Panel block
start_marker = "      {/* Control Panel for Development/Demonstration */}"
end_marker = "      </section>"

start_idx = content.find(start_marker)
end_idx = content.find(end_marker, start_idx) + len(end_marker)

if start_idx == -1 or end_idx == -1:
    print("Could not find control panel block.")
    exit(1)

control_panel_block = content[start_idx:end_idx]

# 2. Add Stats switch to Control Panel
stats_switch_code = """
              {/* Stats Layout Switcher */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 w-24">Stats UI:</span>
                <div className="flex gap-2 p-1 bg-white rounded-full border border-gray-200 shadow-sm">
                  {statsLayoutOptions.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleStatsLayoutChange(item.key)}
                      className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${
                        statsLayout === item.key 
                          ? 'bg-gray-900 text-white' 
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
"""

# Insert stats switch after Gallery switch
gallery_end_idx = control_panel_block.rfind("</div>", 0, control_panel_block.rfind("</div>") - 1)
# Actually, just insert it before the last three </div>s of the layout switchers section
last_divs = "            </div>\n\n          </div>\n        </div>\n      </section>"
if last_divs in control_panel_block:
    control_panel_block = control_panel_block.replace(last_divs, stats_switch_code + last_divs)
else:
    print("Warning: Could not perfectly inject stats layout switcher.")

# 3. Remove Control block from original location
content_without_panel = content[:start_idx] + content[end_idx:]

# 4. Insert Control Block at top
insert_marker = "      {/* Hero Section Rendering Based on Selection */}"
insert_idx = content_without_panel.find(insert_marker)

if insert_idx == -1:
    print("Could not find insert marker.")
    exit(1)

final_content = content_without_panel[:insert_idx] + control_panel_block + "\n\n" + content_without_panel[insert_idx:]

# 5. Swap out <StatsCounter />
stats_replacement = """      {statsLayout === 'option1' && <StatsCounter />}
      {statsLayout === 'option2' && <StatsOption2 />}
      {statsLayout === 'option3' && <StatsOption3 />}"""

final_content = final_content.replace("      <StatsCounter />", stats_replacement)

# Remove any extra blank lines left behind where control panel was
final_content = re.sub(r'\n{3,}', '\n\n', final_content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(final_content)

print("Successfully relocated Control Panel and injected stats rendering.")

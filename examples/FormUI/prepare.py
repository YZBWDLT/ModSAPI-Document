"""从独立的 FormUI 库和示例文件生成一个新的演示工程。"""
import argparse
import json
from pathlib import Path
import shutil
import tempfile


HERE = Path(__file__).resolve().parent


def load(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def save(path, data):
    path.write_text(json.dumps(data, indent=4, ensure_ascii=False) + '\n', encoding='utf-8')


def assemble(library, output):
    library = library.resolve(strict=True)
    output = output.resolve()
    if output.exists():
        raise ValueError('请使用尚不存在的输出目录。')
    for root in (HERE, library):
        if root in output.parents:
            raise ValueError('请在库和示例目录之外创建演示工程。')
    for item in ('behavior/scripts/FormUI/lib.py', 'resource/ui/fui_react.json',
                 'resource/materials/entity.material', 'tools/compile_react.py'):
        if not (library / item).is_file():
            raise ValueError('请指定完整的 FormUI 仓库根目录，缺少 ' + item)

    output.parent.mkdir(parents=True, exist_ok=True)
    ignore = shutil.ignore_patterns('__pycache__', '*.pyc', '*.pyo', 'node_modules')
    with tempfile.TemporaryDirectory(dir=str(output.parent)) as folder:
        project = Path(folder) / 'demo'
        for name in ('behavior', 'resource'):
            shutil.copytree(library / name, project / name, ignore=ignore)
        for name in ('compile_form.py', 'compile_react.py', 'compile_react_assets.py'):
            target = project / 'tools' / name
            target.parent.mkdir(exist_ok=True)
            shutil.copyfile(library / 'tools' / name, target)
        for name in ('behavior', 'resource', 'tools'):
            shutil.copytree(HERE / name, project / name, dirs_exist_ok=True, ignore=ignore)
        additions = load(HERE / 'resources.json')
        defs = project / 'resource/ui/_ui_defs.json'
        data = load(defs)
        for item in additions['ui_defs']:
            if item not in data['ui_defs']:
                data['ui_defs'].append(item)
        save(defs, data)
        material = project / 'resource/materials/entity.material'
        data = load(material)
        data['materials'].update(additions['materials'])
        save(material, data)
        shutil.copyfile(library / 'LICENSE', project / 'LICENSE')
        project.rename(output)
    print('示例工程已生成到', output)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('library', type=Path, help='FormUI 库根目录')
    parser.add_argument('output', type=Path, help='新的演示工程目录')
    args = parser.parse_args()
    assemble(args.library, args.output)

#!/bin/bash

# optimize_assets.sh
# Antigravity Asset Optimization Script for Felipe's Portfolio

echo "=== INICIANDO OTIMIZAÇÃO DE ASSETS ==="

# Diretórios fonte
FOTOS_SRC="./Fotos"
CERT_SRC="./cert"

# Diretórios de destino (dentro do diretório público do Vite)
FOTOS_DST="./public/images/fotos"
CERT_DST="./public/images/cert"

# Cria os diretórios se não existirem
mkdir -p "$FOTOS_DST"
mkdir -p "$CERT_DST"

echo "Diretórios de destino criados/confirmados."

# Função para converter e otimizar imagens
optimize_image() {
    local src_file="$1"
    local dst_dir="$2"
    local filename=$(basename "$src_file")
    # Substitui a extensão por .webp e remove espaços ou caracteres estranhos
    local name_no_ext="${filename%.*}"
    # Transforma em lowercase e substitui espaços por underscores
    local clean_name=$(echo "$name_no_ext" | tr '[:upper:]' '[:lower:]' | tr ' ' '_')
    local dst_file="$dst_dir/${clean_name}.webp"

    echo "Processando: $filename -> ${clean_name}.webp"

    # Converte e redimensiona para no máximo 1600px de largura/altura, mantendo proporção e qualidade 82%
    convert "$src_file" -resize "1600x1600>" -quality 82 "$dst_file"
    
    if [ $? -eq 0 ]; then
        local size_old=$(du -h "$src_file" | cut -f1)
        local size_new=$(du -h "$dst_file" | cut -f1)
        echo "Sucesso! [$size_old] -> [$size_new]"
    else
        echo "ERRO ao processar: $filename"
    fi
}

echo "--- PROCESSANDO CERTIFICADOS ---"
if [ -d "$CERT_SRC" ]; then
    # Processa todos os webp, png, jpg, jpeg do diretório cert
    find "$CERT_SRC" -type f \( -iname "*.webp" -o -iname "*.png" -o -iname "*.jpg" -o -iname "*.jpeg" \) | while read -r file; do
        optimize_image "$file" "$CERT_DST"
    done
else
    echo "Diretório de certificados não encontrado!"
fi

echo "--- PROCESSANDO FOTOS ---"
if [ -d "$FOTOS_SRC" ]; then
    # Processa todos os heic, png, jpg, jpeg do diretório Fotos
    find "$FOTOS_SRC" -type f \( -iname "*.heic" -o -iname "*.png" -o -iname "*.jpg" -o -iname "*.jpeg" \) | while read -r file; do
        optimize_image "$file" "$FOTOS_DST"
    done
else
    echo "Diretório de fotos não encontrado!"
fi

echo "=== OTIMIZAÇÃO CONCLUÍDA COM SUCESSO ==="

-- ============================================================================
-- Cadastro interno das entidades que participam de lançamentos/transações
-- ============================================================================
CREATE TABLE `party` (
  -- Identificador único interno da entidade
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,

  -- Nome que identifica a entidade
  `nm` VARCHAR(160) NOT NULL,

  -- Indica se a entidade está ativa para novos lançamentos/transações
  `is_active` BOOLEAN NOT NULL DEFAULT TRUE,

  -- Timestamps de auditoria do registro (armazenados em UTC)
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),

  INDEX `party_nm_index` (`nm`),
  INDEX `party_is_active_index` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
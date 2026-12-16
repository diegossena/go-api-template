-- ============================================================================
-- 2. Tabela: tx_dtls
-- ISO 20022 TxDtls (Transaction Details dentro de Ntry/NtryDtls/TxDtls)
-- Representa cada transação individual, parcela, baixa parcial ou estorno
-- vinculado a um lançamento interno em ntry
-- ============================================================================
CREATE TABLE `tx_dtls` (
  -- Identificador único interno da transação (Transaction Details)
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,

  -- Chave estrangeira obrigatória vinculando esta transação ao seu lançamento pai (Ntry)
  `ntry_id` BIGINT UNSIGNED NOT NULL,

  -- Entidade vinculada à transação individual (quando diferente ou mais específica que ntry.party_id)
  `party_id` BIGINT UNSIGNED NULL,

  -- ISO 20022 OrgnlTxId (OriginalTransactionIdentification)
  -- Referência ao ID da transação original quando este registro for um estorno (rvsl_ind = TRUE).
  `orgnl_tx_id` BIGINT UNSIGNED NULL,

  -- ISO 20022 CtgyPurp/Cd (Category Purpose / Code - ExternalCategoryPurpose1Code)
  -- Código oficial de 4 letras para uso comum de empresa privada.
  -- BONU (Bonus): bônus, premiação ou gratificação.
  -- CASH (Cash Management Transfer): movimentação de gestão de caixa.
  -- CCRD (Credit Card Payment): pagamento de fatura ou compra no cartão de crédito.
  -- CORT (Trade Settlement Payment): pagamento de liquidação comercial ou operacional.
  -- DCRD (Debit Card Payment): pagamento com cartão de débito.
  -- EPAY (E-Payment): pagamento eletrônico.
  -- FCOL (Fee Collection): cobrança de tarifas ou taxas.
  -- GOVT (Government Payment): pagamento a órgãos ou entidades governamentais.
  -- INTE (Interest): cobrança ou pagamento de juros.
  -- LOAN (Loan): empréstimo ou financiamento.
  -- MP2B (Mobile P2B): pagamento móvel para empresa.
  -- OTHR (Other): outra finalidade não especificada.
  -- RRCT (Reimbursement Receivable): reembolso a receber.
  -- RVPM (Reimbursement Paid): reembolso pago.
  -- SALA (Salary): salário, pró-labore ou folha de pagamento.
  -- SUPP (Supplier Payment): pagamento a fornecedor.
  -- TAXS (Tax Payment): pagamento de impostos ou tributos.
  -- TRAD (Trade): operação comercial ou compra e venda de mercadorias e serviços.
  -- TREA (Treasury Payment): movimentação de tesouraria.
  -- VATX (Value Added Tax Payment): pagamento de imposto sobre valor agregado (IVA).
  -- WHLD (Withholding): retenção de tributos na fonte.
  -- CIPC (Commercial Invoice Payment): pagamento de fatura comercial ou duplicata.
  -- CPAY (Card Payment): pagamento com cartão.
  `ctgy_purp_cd` CHAR(4) NULL,

  -- ISO 20022 CdtDbtInd (CreditDebitIndicator)
  -- CRDT (Credit): entrada de recurso / título a receber.
  -- DBIT (Debit): saída de recurso / título a pagar.
  `cdt_dbt_ind` ENUM('CRDT', 'DBIT') NOT NULL,

  -- ISO 20022 TxSts (TransactionIndividualStatusCode)
  -- PDNG (Pending): transação agendada ou aguardando liquidação.
  -- ACSC (AcceptedSettlementCompleted): transação liquidada / compensada com sucesso.
  -- CANC (Cancelled): transação cancelada antes da liquidação.
  `tx_sts` ENUM('PDNG', 'ACSC', 'CANC') NOT NULL DEFAULT 'PDNG',

  -- ISO 20022 RvslInd (ReversalIndicator)
  -- FALSE: transação normal (pagamento/recebimento).
  -- TRUE: transação de estorno que reverte uma transação anterior referenciada em orgnl_tx_id.
  `rvsl_ind` BOOLEAN NOT NULL DEFAULT FALSE,

  -- ISO 20022 InstdAmt (InstructedAmount)
  -- Valor monetário desta transação individual (validado na aplicação como > 0).
  `instd_amt` DECIMAL(19, 4) UNSIGNED NOT NULL,

  -- ISO 20022 AddtlTxInf (AdditionalTransactionInformation)
  -- Descrição livre ou histórico complementar desta transação/parcela.
  `addtl_tx_inf` VARCHAR(255) NOT NULL,

  -- ISO 20022 IntrBkSttlmDt / SttlmDt (SettlementDate)
  -- Data e hora efetiva da liquidação desta transação (NULL enquanto tx_sts = 'PDNG').
  `sttlm_dt` TIMESTAMP NULL DEFAULT NULL,

  -- Timestamps de auditoria do registro (armazenados em UTC)
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),

  CONSTRAINT `tx_dtls_ntry_id_foreign`
    FOREIGN KEY (`ntry_id`) REFERENCES `ntry` (`id`),

  CONSTRAINT `tx_dtls_party_id_foreign`
    FOREIGN KEY (`party_id`) REFERENCES `party` (`id`),

  CONSTRAINT `tx_dtls_orgnl_tx_id_foreign`
    FOREIGN KEY (`orgnl_tx_id`) REFERENCES `tx_dtls` (`id`),

  INDEX `tx_dtls_ntry_id_index` (`ntry_id`),
  INDEX `tx_dtls_party_id_index` (`party_id`),
  INDEX `tx_dtls_cdt_dbt_ind_tx_sts_index` (`cdt_dbt_ind`, `tx_sts`),
  INDEX `tx_dtls_ctgy_purp_cd_index` (`ctgy_purp_cd`),
  INDEX `tx_dtls_sttlm_dt_index` (`sttlm_dt`),
  INDEX `tx_dtls_orgnl_tx_id_index` (`orgnl_tx_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
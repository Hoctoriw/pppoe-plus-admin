export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          default_map_layer: string
          id: number
          support_email: string
          trial_days: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          default_map_layer?: string
          id?: number
          support_email?: string
          trial_days?: number
          updated_at?: string
        }
        Update: {
          default_map_layer?: string
          id?: number
          support_email?: string
          trial_days?: number
          updated_at?: string
        }
        Relationships: []
      }
      backup_settings: {
        Row: {
          created_at: string
          email: string
          last_sent_at: string | null
          owner_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          last_sent_at?: string | null
          owner_id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          last_sent_at?: string | null
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      bank_accounts: {
        Row: {
          account_digit: string | null
          account_number: string | null
          active: boolean
          agency: string | null
          agency_digit: string | null
          api_key: string | null
          bank_code: string | null
          convenio: string | null
          created_at: string
          environment: string
          id: string
          name: string
          owner_id: string
          provider: string
          updated_at: string
          wallet: string | null
        }
        ComputedFields: never
        Insert: {
          account_digit?: string | null
          account_number?: string | null
          active?: boolean
          agency?: string | null
          agency_digit?: string | null
          api_key?: string | null
          bank_code?: string | null
          convenio?: string | null
          created_at?: string
          environment?: string
          id?: string
          name: string
          owner_id?: string
          provider?: string
          updated_at?: string
          wallet?: string | null
        }
        Update: {
          account_digit?: string | null
          account_number?: string | null
          active?: boolean
          agency?: string | null
          agency_digit?: string | null
          api_key?: string | null
          bank_code?: string | null
          convenio?: string | null
          created_at?: string
          environment?: string
          id?: string
          name?: string
          owner_id?: string
          provider?: string
          updated_at?: string
          wallet?: string | null
        }
        Relationships: []
      }
      cloud_pairing_state: {
        Row: {
          code: string
          created_at: string
          id: string
          online_url: string
          owner_id: string
          poll_secret: string
          status: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          online_url: string
          owner_id?: string
          poll_secret: string
          status?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          online_url?: string
          owner_id?: string
          poll_secret?: string
          status?: string
        }
        Relationships: []
      }
      customer_equipment: {
        Row: {
          brand: string | null
          created_at: string
          customer_id: string
          delivered_at: string | null
          equipment_type: string
          id: string
          mac_address: string | null
          model: string | null
          notes: string | null
          owner_id: string
          returned_at: string | null
          serial_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          created_at?: string
          customer_id: string
          delivered_at?: string | null
          equipment_type: string
          id?: string
          mac_address?: string | null
          model?: string | null
          notes?: string | null
          owner_id?: string
          returned_at?: string | null
          serial_number?: string | null
          updated_at?: string
        }
        Update: {
          brand?: string | null
          created_at?: string
          customer_id?: string
          delivered_at?: string | null
          equipment_type?: string
          id?: string
          mac_address?: string | null
          model?: string | null
          notes?: string | null
          owner_id?: string
          returned_at?: string | null
          serial_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_equipment_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          acct_input_bytes: number
          acct_output_bytes: number
          acct_session_time: number
          acct_updated_at: string | null
          address_number: string | null
          city: string | null
          created_at: string
          created_by: string
          cto_id: string | null
          cto_port: number | null
          district: string | null
          document: string
          due_day: number | null
          email: string | null
          full_name: string
          id: string
          ipoe_ip: unknown
          last_sync_at: string | null
          latitude: number | null
          longitude: number | null
          mac_address: unknown
          notes: string | null
          online: boolean
          owner_id: string
          phone: string
          plan_id: string | null
          postal_code: string | null
          pppoe_password: string | null
          pppoe_username: string | null
          router_id: string | null
          state: string | null
          status: Database["public"]["Enums"]["customer_status"]
          street: string | null
          sync_error: string | null
          sync_status: string
          technology: Database["public"]["Enums"]["access_technology"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acct_input_bytes?: number
          acct_output_bytes?: number
          acct_session_time?: number
          acct_updated_at?: string | null
          address_number?: string | null
          city?: string | null
          created_at?: string
          created_by: string
          cto_id?: string | null
          cto_port?: number | null
          district?: string | null
          document: string
          due_day?: number | null
          email?: string | null
          full_name: string
          id?: string
          ipoe_ip?: unknown
          last_sync_at?: string | null
          latitude?: number | null
          longitude?: number | null
          mac_address?: unknown
          notes?: string | null
          online?: boolean
          owner_id?: string
          phone: string
          plan_id?: string | null
          postal_code?: string | null
          pppoe_password?: string | null
          pppoe_username?: string | null
          router_id?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["customer_status"]
          street?: string | null
          sync_error?: string | null
          sync_status?: string
          technology: Database["public"]["Enums"]["access_technology"]
          updated_at?: string
        }
        Update: {
          acct_input_bytes?: number
          acct_output_bytes?: number
          acct_session_time?: number
          acct_updated_at?: string | null
          address_number?: string | null
          city?: string | null
          created_at?: string
          created_by?: string
          cto_id?: string | null
          cto_port?: number | null
          district?: string | null
          document?: string
          due_day?: number | null
          email?: string | null
          full_name?: string
          id?: string
          ipoe_ip?: unknown
          last_sync_at?: string | null
          latitude?: number | null
          longitude?: number | null
          mac_address?: unknown
          notes?: string | null
          online?: boolean
          owner_id?: string
          phone?: string
          plan_id?: string | null
          postal_code?: string | null
          pppoe_password?: string | null
          pppoe_username?: string | null
          router_id?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["customer_status"]
          street?: string | null
          sync_error?: string | null
          sync_status?: string
          technology?: Database["public"]["Enums"]["access_technology"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_cto_id_fkey"
            columns: ["cto_id"]
            isOneToOne: false
            referencedRelation: "ftth_nodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customers_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customers_router_id_fkey"
            columns: ["router_id"]
            isOneToOne: false
            referencedRelation: "routers"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_requests: {
        Row: {
          company: string
          created_at: string
          email: string
          id: string
          name: string
          size: string
          status: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          company: string
          created_at?: string
          email: string
          id?: string
          name: string
          size: string
          status?: string
          whatsapp: string
        }
        Update: {
          company?: string
          created_at?: string
          email?: string
          id?: string
          name?: string
          size?: string
          status?: string
          whatsapp?: string
        }
        Relationships: []
      }
      ftth_nodes: {
        Row: {
          cable_anchors: NonNullable<Json>
          cable_fiber_number: number
          cable_fibers: number | null
          cable_length_m: number | null
          connector_count: number
          created_at: string
          distribution_ratio: number
          fusion_count: number
          id: string
          latitude: number
          longitude: number
          name: string
          node_type: string
          notes: string | null
          owner_id: string
          parent_id: string | null
          parent_in_fiber: number | null
          parent_leg: string
          parent_port: number | null
          pon_port: number | null
          ports: number
          slack_m: number
          splitter_ratio: number
          splitter_tap: number
          splitter_type: string
          tx_power_dbm: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cable_anchors?: NonNullable<Json>
          cable_fiber_number?: number
          cable_fibers?: number | null
          cable_length_m?: number | null
          connector_count?: number
          created_at?: string
          distribution_ratio?: number
          fusion_count?: number
          id?: string
          latitude: number
          longitude: number
          name: string
          node_type: string
          notes?: string | null
          owner_id?: string
          parent_id?: string | null
          parent_in_fiber?: number | null
          parent_leg?: string
          parent_port?: number | null
          pon_port?: number | null
          ports?: number
          slack_m?: number
          splitter_ratio?: number
          splitter_tap?: number
          splitter_type?: string
          tx_power_dbm?: number
          updated_at?: string
        }
        Update: {
          cable_anchors?: NonNullable<Json>
          cable_fiber_number?: number
          cable_fibers?: number | null
          cable_length_m?: number | null
          connector_count?: number
          created_at?: string
          distribution_ratio?: number
          fusion_count?: number
          id?: string
          latitude?: number
          longitude?: number
          name?: string
          node_type?: string
          notes?: string | null
          owner_id?: string
          parent_id?: string | null
          parent_in_fiber?: number | null
          parent_leg?: string
          parent_port?: number | null
          pon_port?: number | null
          ports?: number
          slack_m?: number
          splitter_ratio?: number
          splitter_tap?: number
          splitter_type?: string
          tx_power_dbm?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ftth_nodes_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "ftth_nodes"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount: number
          bank_account_id: string | null
          barcode: string | null
          boleto_status: string
          boleto_url: string | null
          created_at: string
          created_by: string
          customer_id: string
          due_date: string
          id: string
          linha_digitavel: string | null
          method: string | null
          nosso_numero: string | null
          notes: string | null
          owner_id: string
          paid_at: string | null
          provider_charge_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          bank_account_id?: string | null
          barcode?: string | null
          boleto_status?: string
          boleto_url?: string | null
          created_at?: string
          created_by: string
          customer_id: string
          due_date: string
          id?: string
          linha_digitavel?: string | null
          method?: string | null
          nosso_numero?: string | null
          notes?: string | null
          owner_id?: string
          paid_at?: string | null
          provider_charge_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          bank_account_id?: string | null
          barcode?: string | null
          boleto_status?: string
          boleto_url?: string | null
          created_at?: string
          created_by?: string
          customer_id?: string
          due_date?: string
          id?: string
          linha_digitavel?: string | null
          method?: string | null
          nosso_numero?: string | null
          notes?: string | null
          owner_id?: string
          paid_at?: string | null
          provider_charge_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_bank_account_id_fkey"
            columns: ["bank_account_id"]
            isOneToOne: false
            referencedRelation: "bank_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      license_payments: {
        Row: {
          amount: number
          created_at: string
          days: number
          id: string
          includes_network: boolean
          pix_payload: string | null
          plan_id: string | null
          plan_name: string
          provider_charge_id: string | null
          status: string
          txid: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          days: number
          id?: string
          includes_network?: boolean
          pix_payload?: string | null
          plan_id?: string | null
          plan_name: string
          provider_charge_id?: string | null
          status?: string
          txid: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          days?: number
          id?: string
          includes_network?: boolean
          pix_payload?: string | null
          plan_id?: string | null
          plan_name?: string
          provider_charge_id?: string | null
          status?: string
          txid?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "license_payments_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "license_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      license_plans: {
        Row: {
          active: boolean
          created_at: string
          days: number
          id: string
          includes_network: boolean
          name: string
          price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          days: number
          id?: string
          includes_network?: boolean
          name: string
          price: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          days?: number
          id?: string
          includes_network?: boolean
          name?: string
          price?: number
          updated_at?: string
        }
        Relationships: []
      }
      license_settings: {
        Row: {
          active: boolean
          api_key: string | null
          created_at: string
          environment: string
          id: number
          provider: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          api_key?: string | null
          created_at?: string
          environment?: string
          id?: number
          provider?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          api_key?: string | null
          created_at?: string
          environment?: string
          id?: number
          provider?: string
          updated_at?: string
        }
        Relationships: []
      }
      licenses: {
        Row: {
          created_at: string
          expires_at: string
          has_network: boolean
          has_speedtest: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          has_network?: boolean
          has_speedtest?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          has_network?: boolean
          has_speedtest?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      olts: {
        Row: {
          created_at: string
          host: string
          id: string
          model: string | null
          name: string
          notes: string | null
          owner_id: string
          pon_ports: number
          snmp_community: string
          snmp_port: number
          updated_at: string
          vendor: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          host: string
          id?: string
          model?: string | null
          name: string
          notes?: string | null
          owner_id?: string
          pon_ports?: number
          snmp_community?: string
          snmp_port?: number
          updated_at?: string
          vendor?: string
        }
        Update: {
          created_at?: string
          host?: string
          id?: string
          model?: string | null
          name?: string
          notes?: string | null
          owner_id?: string
          pon_ports?: number
          snmp_community?: string
          snmp_port?: number
          updated_at?: string
          vendor?: string
        }
        Relationships: []
      }
      onprem_pairings: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          hostname: string | null
          issued_token: string | null
          local_ip: string | null
          owner_id: string | null
          poll_hash: string
          status: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          hostname?: string | null
          issued_token?: string | null
          local_ip?: string | null
          owner_id?: string | null
          poll_hash: string
          status?: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          hostname?: string | null
          issued_token?: string | null
          local_ip?: string | null
          owner_id?: string | null
          poll_hash?: string
          status?: string
        }
        Relationships: []
      }
      onprem_sync_tokens: {
        Row: {
          created_at: string
          last_used_at: string | null
          owner_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          last_used_at?: string | null
          owner_id: string
          token_hash: string
        }
        Update: {
          created_at?: string
          last_used_at?: string | null
          owner_id?: string
          token_hash?: string
        }
        Relationships: []
      }
      plans: {
        Row: {
          created_at: string
          description: string | null
          download_mbps: number
          id: string
          monthly_price: number
          name: string
          owner_id: string
          status: Database["public"]["Enums"]["plan_status"]
          technology: Database["public"]["Enums"]["access_technology"] | null
          updated_at: string
          upload_mbps: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          download_mbps: number
          id?: string
          monthly_price: number
          name: string
          owner_id?: string
          status?: Database["public"]["Enums"]["plan_status"]
          technology?: Database["public"]["Enums"]["access_technology"] | null
          updated_at?: string
          upload_mbps: number
        }
        Update: {
          created_at?: string
          description?: string | null
          download_mbps?: number
          id?: string
          monthly_price?: number
          name?: string
          owner_id?: string
          status?: Database["public"]["Enums"]["plan_status"]
          technology?: Database["public"]["Enums"]["access_technology"] | null
          updated_at?: string
          upload_mbps?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          active: boolean
          avatar_url: string | null
          created_at: string
          full_name: string
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          avatar_url?: string | null
          created_at?: string
          full_name?: string
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          avatar_url?: string | null
          created_at?: string
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      prospect_automation: {
        Row: {
          daily_limit: number
          enabled: boolean
          id: number
          last_error: string | null
          last_failed: number
          last_run_at: string | null
          last_run_day: string | null
          last_sent: number
          uf: string
        }
        ComputedFields: never
        Insert: {
          daily_limit?: number
          enabled?: boolean
          id?: number
          last_error?: string | null
          last_failed?: number
          last_run_at?: string | null
          last_run_day?: string | null
          last_sent?: number
          uf?: string
        }
        Update: {
          daily_limit?: number
          enabled?: boolean
          id?: number
          last_error?: string | null
          last_failed?: number
          last_run_at?: string | null
          last_run_day?: string | null
          last_sent?: number
          uf?: string
        }
        Relationships: []
      }
      prospects: {
        Row: {
          city: string
          claimed_at: string | null
          company: string
          created_at: string
          email: string
          error: string | null
          id: string
          sent_at: string | null
          status: string
          uf: string
        }
        ComputedFields: never
        Insert: {
          city?: string
          claimed_at?: string | null
          company?: string
          created_at?: string
          email: string
          error?: string | null
          id?: string
          sent_at?: string | null
          status?: string
          uf?: string
        }
        Update: {
          city?: string
          claimed_at?: string | null
          company?: string
          created_at?: string
          email?: string
          error?: string | null
          id?: string
          sent_at?: string | null
          status?: string
          uf?: string
        }
        Relationships: []
      }
      radius_appliances: {
        Row: {
          hostname: string
          id: string
          last_seen_at: string
          local_ip: string | null
          machine_id: string
          owner_id: string | null
          radius_ok: boolean
          token_hash: string | null
          uptime: string | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          hostname: string
          id?: string
          last_seen_at?: string
          local_ip?: string | null
          machine_id?: string
          owner_id?: string | null
          radius_ok?: boolean
          token_hash?: string | null
          uptime?: string | null
          version?: string | null
        }
        Update: {
          hostname?: string
          id?: string
          last_seen_at?: string
          local_ip?: string | null
          machine_id?: string
          owner_id?: string | null
          radius_ok?: boolean
          token_hash?: string | null
          uptime?: string | null
          version?: string | null
        }
        Relationships: []
      }
      radius_pairings: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          hostname: string
          issued_token: string | null
          local_ip: string | null
          poll_hash: string
          status: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          hostname: string
          issued_token?: string | null
          local_ip?: string | null
          poll_hash: string
          status?: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          hostname?: string
          issued_token?: string | null
          local_ip?: string | null
          poll_hash?: string
          status?: string
        }
        Relationships: []
      }
      router_commands: {
        Row: {
          body: Json | null
          created_at: string
          done_at: string | null
          http_status: number | null
          id: string
          method: string
          owner_id: string
          path: string
          result: string | null
          router_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          body?: Json | null
          created_at?: string
          done_at?: string | null
          http_status?: number | null
          id?: string
          method: string
          owner_id: string
          path: string
          result?: string | null
          router_id: string
          status?: string
        }
        Update: {
          body?: Json | null
          created_at?: string
          done_at?: string | null
          http_status?: number | null
          id?: string
          method?: string
          owner_id?: string
          path?: string
          result?: string | null
          router_id?: string
          status?: string
        }
        Relationships: []
      }
      router_destination_approvals: {
        Row: {
          approved_at: string
          approved_by: string
          base_url: string
          owner_id: string
          router_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          approved_by: string
          base_url: string
          owner_id: string
          router_id: string
        }
        Update: {
          approved_at?: string
          approved_by?: string
          base_url?: string
          owner_id?: string
          router_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "router_destination_approvals_router_id_fkey"
            columns: ["router_id"]
            isOneToOne: true
            referencedRelation: "routers"
            referencedColumns: ["id"]
          },
        ]
      }
      routers: {
        Row: {
          active: boolean
          base_url: string
          connection_mode: string
          created_at: string
          dhcp_server: string | null
          id: string
          last_check_at: string | null
          last_check_message: string | null
          last_check_ok: boolean | null
          name: string
          owner_id: string
          password: string
          radius_acct_port: number
          radius_auth_port: number
          radius_enabled: boolean
          radius_host: string | null
          radius_secret: string | null
          updated_at: string
          username: string
          via_agent: boolean
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          base_url: string
          connection_mode?: string
          created_at?: string
          dhcp_server?: string | null
          id?: string
          last_check_at?: string | null
          last_check_message?: string | null
          last_check_ok?: boolean | null
          name: string
          owner_id?: string
          password: string
          radius_acct_port?: number
          radius_auth_port?: number
          radius_enabled?: boolean
          radius_host?: string | null
          radius_secret?: string | null
          updated_at?: string
          username: string
          via_agent?: boolean
        }
        Update: {
          active?: boolean
          base_url?: string
          connection_mode?: string
          created_at?: string
          dhcp_server?: string | null
          id?: string
          last_check_at?: string | null
          last_check_message?: string | null
          last_check_ok?: boolean | null
          name?: string
          owner_id?: string
          password?: string
          radius_acct_port?: number
          radius_auth_port?: number
          radius_enabled?: boolean
          radius_host?: string | null
          radius_secret?: string | null
          updated_at?: string
          username?: string
          via_agent?: boolean
        }
        Relationships: []
      }
      user_messages: {
        Row: {
          body: string
          created_at: string
          error: string | null
          id: string
          parent_id: string | null
          provider_message_id: string | null
          recipient_email: string
          recipient_id: string
          recipient_name: string
          sender_id: string
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          error?: string | null
          id?: string
          parent_id?: string | null
          provider_message_id?: string | null
          recipient_email: string
          recipient_id: string
          recipient_name?: string
          sender_id: string
          status?: string
          subject: string
        }
        Update: {
          body?: string
          created_at?: string
          error?: string | null
          id?: string
          parent_id?: string | null
          provider_message_id?: string | null
          recipient_email?: string
          recipient_id?: string
          recipient_name?: string
          sender_id?: string
          status?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_messages_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "user_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          can_export_network: boolean
          created_at: string
          id: string
          owner_id: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_export_network?: boolean
          created_at?: string
          id?: string
          owner_id?: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          can_export_network?: boolean
          created_at?: string
          id?: string
          owner_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_export_users: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      admin_list_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          active: boolean
          created_at: string
          email: string
          full_name: string
          id: string
          roles: string[]
        }[]
      }
      can_export_network: { Args: Record<PropertyKey, never>; Returns: boolean }
      can_manage_network: { Args: Record<PropertyKey, never>; Returns: boolean }
      claim_prospect_automation: {
        Args: Record<PropertyKey, never>
        Returns: {
          daily_limit: number
          enabled: boolean
          id: number
          last_error: string | null
          last_failed: number
          last_run_at: string | null
          last_run_day: string | null
          last_sent: number
          uf: string
        }[]
        SetofOptions: {
          from: "*"
          to: "prospect_automation"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_team_access: {
        Args: { _owner_id: string; _user_id: string }
        Returns: boolean
      }
      my_license: { Args: Record<PropertyKey, never>; Returns: Json }
      new_trial_expires_at: { Args: { _started_at: string }; Returns: string }
      set_default_map_layer: { Args: { _layer: string }; Returns: undefined }
      set_support_email: { Args: { _email: string }; Returns: undefined }
      set_team_export: {
        Args: { _allowed: boolean; _user_id: string }
        Returns: undefined
      }
      set_trial_days: { Args: { _days: number }; Returns: undefined }
    }
    Enums: {
      access_technology: "pppoe" | "ipoe" | "hotspot"
      app_role: "admin" | "operator" | "viewer"
      customer_status: "active" | "suspended" | "pending" | "cancelled"
      plan_status: "active" | "inactive"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      access_technology: ["pppoe", "ipoe", "hotspot"],
      app_role: ["admin", "operator", "viewer"],
      customer_status: ["active", "suspended", "pending", "cancelled"],
      plan_status: ["active", "inactive"],
    },
  },
} as const
